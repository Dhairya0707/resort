import Database, { Room, Booking, Service, Invoice } from '../models/Database';
import { authController } from './AuthController';

export class GuestController {
  private db = Database.getInstance();

  public searchRooms(checkIn: string, checkOut: string, roomType?: string): Room[] {
    return this.db.rooms.filter(room => {
      const typeMatch = !roomType || room.type.toLowerCase().includes(roomType.toLowerCase());
      const isAvailable = room.status === 'available' && 
                         this.db.validateBooking(room.room_id, checkIn, checkOut);
      return typeMatch && isAvailable;
    });
  }

  public bookRoom(roomId: string, checkIn: string, checkOut: string): Booking | null {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'guest') {
      return null;
    }

    if (!this.db.validateBooking(roomId, checkIn, checkOut)) {
      return null;
    }

    const room = this.db.rooms.find(r => r.room_id === roomId);
    if (!room) return null;

    // Calculate total amount based on nights and room tariff
    const nights = Math.ceil((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / (1000 * 60 * 60 * 24));
    const totalAmount = nights * room.tariff;

    const booking: Booking = {
      booking_id: `B${Date.now()}`,
      guest_id: currentUser.id,
      room_id: roomId,
      check_in: checkIn,
      check_out: checkOut,
      status: 'confirmed',
      total_amount: totalAmount
    };

    this.db.bookings.push(booking);
    
    // Update room status
    room.status = 'occupied';

    return booking;
  }

  public getMyBookings(): Booking[] {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'guest') {
      return [];
    }

    return this.db.bookings.filter(b => b.guest_id === currentUser.id);
  }

  public cancelBooking(bookingId: string): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'guest') {
      return false;
    }

    const booking = this.db.bookings.find(b => 
      b.booking_id === bookingId && b.guest_id === currentUser.id
    );

    if (!booking || booking.status === 'checked-in') {
      return false;
    }

    booking.status = 'cancelled';
    
    // Update room status back to available
    const room = this.db.rooms.find(r => r.room_id === booking.room_id);
    if (room) {
      room.status = 'available';
    }

    return true;
  }

  public requestService(bookingId: string, serviceType: string, cost: number): Service | null {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'guest') {
      return null;
    }

    const booking = this.db.bookings.find(b => 
      b.booking_id === bookingId && b.guest_id === currentUser.id
    );

    if (!booking || booking.status !== 'checked-in') {
      return null;
    }

    const service: Service = {
      service_id: `SV${Date.now()}`,
      booking_id: bookingId,
      type: serviceType,
      cost,
      status: 'requested'
    };

    this.db.services.push(service);
    return service;
  }

  public getMyInvoices(): Invoice[] {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'guest') {
      return [];
    }

    const myBookings = this.getMyBookings();
    const bookingIds = myBookings.map(b => b.booking_id);

    return this.db.invoices.filter(i => bookingIds.includes(i.booking_id));
  }

  public makePayment(invoiceId: string, method: 'card' | 'cash' | 'online', amount: number): boolean {
    const invoice = this.db.invoices.find(i => i.invoice_id === invoiceId);
    if (!invoice || invoice.payment_status === 'paid') {
      return false;
    }

    const payment = {
      payment_id: `P${Date.now()}`,
      invoice_id: invoiceId,
      method,
      date: new Date().toISOString().split('T')[0],
      amount
    };

    this.db.payments.push(payment);
    invoice.payment_status = 'paid';

    return true;
  }
}

export const guestController = new GuestController();