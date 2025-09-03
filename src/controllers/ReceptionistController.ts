import Database, { Booking, Invoice, Room } from '../models/Database';
import { authController } from './AuthController';

export class ReceptionistController {
  private db = Database.getInstance();

  public getTodaysArrivals(): Booking[] {
    const today = new Date().toISOString().split('T')[0];
    return this.db.bookings.filter(b => 
      b.check_in === today && b.status === 'confirmed'
    );
  }

  public getTodaysDepartures(): Booking[] {
    const today = new Date().toISOString().split('T')[0];
    return this.db.bookings.filter(b => 
      b.check_out === today && b.status === 'checked-in'
    );
  }

  public checkInGuest(bookingId: string): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'receptionist') {
      return false;
    }

    const booking = this.db.bookings.find(b => b.booking_id === bookingId);
    if (!booking || booking.status !== 'confirmed') {
      return false;
    }

    booking.status = 'checked-in';
    return true;
  }

  public checkOutGuest(bookingId: string): Invoice | null {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'receptionist') {
      return null;
    }

    const booking = this.db.bookings.find(b => b.booking_id === bookingId);
    if (!booking || booking.status !== 'checked-in') {
      return null;
    }

    booking.status = 'checked-out';
    
    // Update room status
    const room = this.db.rooms.find(r => r.room_id === booking.room_id);
    if (room) {
      room.status = 'available';
      room.housekeeping_status = 'dirty';
    }

    // Generate invoice
    return this.db.generateInvoice(bookingId);
  }

  public allocateRoom(bookingId: string, roomId: string): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'receptionist') {
      return false;
    }

    const booking = this.db.bookings.find(b => b.booking_id === bookingId);
    const room = this.db.rooms.find(r => r.room_id === roomId);

    if (!booking || !room || room.status !== 'available') {
      return false;
    }

    // Check if room is available for the booking dates
    if (!this.db.validateBooking(roomId, booking.check_in, booking.check_out)) {
      return false;
    }

    booking.room_id = roomId;
    room.status = 'occupied';

    return true;
  }

  public getAllRooms(): Room[] {
    return this.db.rooms;
  }

  public updateRoomStatus(roomId: string, status: Room['status']): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'receptionist') {
      return false;
    }

    const room = this.db.rooms.find(r => r.room_id === roomId);
    if (!room) {
      return false;
    }

    room.status = status;
    return true;
  }

  public processPayment(invoiceId: string, method: 'card' | 'cash' | 'online', amount: number): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'receptionist') {
      return false;
    }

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

  public getGuestDetails(guestId: string) {
    const guest = this.db.guests.find(g => g.guest_id === guestId);
    if (!guest) return null;

    const bookings = this.db.bookings.filter(b => b.guest_id === guestId);
    return { guest, bookings };
  }

  public getAllBookings(): Booking[] {
    return this.db.bookings;
  }
}

export const receptionistController = new ReceptionistController();