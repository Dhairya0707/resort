// Static Database Implementation
export interface Guest {
  guest_id: string;
  name: string;
  contact: string;
  email: string;
  login_cred: { username: string; password: string };
  preferences: string[];
}

export interface Room {
  room_id: string;
  type: string;
  tariff: number;
  status: 'available' | 'occupied' | 'maintenance';
  housekeeping_status: 'clean' | 'dirty' | 'in-progress';
  amenities: string[];
}

export interface Booking {
  booking_id: string;
  guest_id: string;
  room_id: string;
  check_in: string;
  check_out: string;
  status: 'confirmed' | 'checked-in' | 'checked-out' | 'cancelled';
  total_amount: number;
}

export interface Invoice {
  invoice_id: string;
  booking_id: string;
  total_amount: number;
  taxes: number;
  payment_status: 'pending' | 'paid' | 'overdue';
  created_date: string;
}

export interface Payment {
  payment_id: string;
  invoice_id: string;
  method: 'card' | 'cash' | 'online';
  date: string;
  amount: number;
}

export interface HousekeepingTask {
  task_id: string;
  room_id: string;
  staff_id: string;
  status: 'pending' | 'in-progress' | 'completed';
  deadline: string;
  type: string;
}

export interface Staff {
  staff_id: string;
  name: string;
  role: 'receptionist' | 'manager' | 'housekeeper';
  login_cred: { username: string; password: string };
  contact: string;
}

export interface Service {
  service_id: string;
  booking_id: string;
  type: string;
  cost: number;
  status: 'requested' | 'in-progress' | 'completed';
}

export interface InventoryItem {
  item_id: string;
  name: string;
  quantity: number;
  supplier_id: string;
  last_order_date: string;
  reorder_level: number;
}

export interface Supplier {
  supplier_id: string;
  name: string;
  contact: string;
  email: string;
  items: string[];
}

class Database {
  private static instance: Database;

  public guests: Guest[] = [
    {
      guest_id: 'G001',
      name: 'John Smith',
      contact: '+1-555-0123',
      email: 'john.smith@email.com',
      login_cred: { username: 'johnsmith', password: 'guest123' },
      preferences: ['ocean view', 'king bed', 'wifi']
    },
    {
      guest_id: 'G002',
      name: 'Emma Johnson',
      contact: '+1-555-0124',
      email: 'emma.johnson@email.com',
      login_cred: { username: 'emmaj', password: 'guest123' },
      preferences: ['pool access', 'spa services', 'room service']
    }
  ];

  public rooms: Room[] = [
    {
      room_id: 'R101',
      type: 'Ocean View Suite',
      tariff: 350,
      status: 'available',
      housekeeping_status: 'clean',
      amenities: ['ocean view', 'king bed', 'balcony', 'minibar']
    },
    {
      room_id: 'R102',
      type: 'Garden Villa',
      tariff: 280,
      status: 'occupied',
      housekeeping_status: 'clean',
      amenities: ['garden view', 'queen bed', 'private patio', 'kitchenette']
    },
    {
      room_id: 'R103',
      type: 'Beach Bungalow',
      tariff: 420,
      status: 'available',
      housekeeping_status: 'dirty',
      amenities: ['beach access', 'king bed', 'outdoor shower', 'hot tub']
    },
    {
      room_id: 'R104',
      type: 'Standard Room',
      tariff: 180,
      status: 'maintenance',
      housekeeping_status: 'in-progress',
      amenities: ['city view', 'queen bed', 'wifi', 'air conditioning']
    }
  ];

  public bookings: Booking[] = [
    {
      booking_id: 'B001',
      guest_id: 'G001',
      room_id: 'R102',
      check_in: '2025-01-15',
      check_out: '2025-01-20',
      status: 'checked-in',
      total_amount: 1400
    }
  ];

  public invoices: Invoice[] = [
    {
      invoice_id: 'I001',
      booking_id: 'B001',
      total_amount: 1540,
      taxes: 140,
      payment_status: 'paid',
      created_date: '2025-01-15'
    }
  ];

  public payments: Payment[] = [
    {
      payment_id: 'P001',
      invoice_id: 'I001',
      method: 'card',
      date: '2025-01-15',
      amount: 1540
    }
  ];

  public housekeepingTasks: HousekeepingTask[] = [
    {
      task_id: 'H001',
      room_id: 'R103',
      staff_id: 'S003',
      status: 'pending',
      deadline: '2025-01-14T14:00:00Z',
      type: 'deep cleaning'
    },
    {
      task_id: 'H002',
      room_id: 'R104',
      staff_id: 'S004',
      status: 'in-progress',
      deadline: '2025-01-14T16:00:00Z',
      type: 'maintenance cleaning'
    }
  ];

  public staff: Staff[] = [
    {
      staff_id: 'S001',
      name: 'Sarah Wilson',
      role: 'receptionist',
      login_cred: { username: 'sarahw', password: 'staff123' },
      contact: '+1-555-0201'
    },
    {
      staff_id: 'S002',
      name: 'Michael Brown',
      role: 'manager',
      login_cred: { username: 'michaelb', password: 'manager123' },
      contact: '+1-555-0202'
    },
    {
      staff_id: 'S003',
      name: 'Lisa Davis',
      role: 'housekeeper',
      login_cred: { username: 'lisad', password: 'house123' },
      contact: '+1-555-0203'
    },
    {
      staff_id: 'S004',
      name: 'Robert Chen',
      role: 'housekeeper',
      login_cred: { username: 'robertc', password: 'house123' },
      contact: '+1-555-0204'
    }
  ];

  public services: Service[] = [
    {
      service_id: 'SV001',
      booking_id: 'B001',
      type: 'Spa Package',
      cost: 150,
      status: 'completed'
    }
  ];

  public inventory: InventoryItem[] = [
    {
      item_id: 'IT001',
      name: 'Towels',
      quantity: 150,
      supplier_id: 'SUP001',
      last_order_date: '2025-01-10',
      reorder_level: 50
    },
    {
      item_id: 'IT002',
      name: 'Bed Sheets',
      quantity: 80,
      supplier_id: 'SUP001',
      last_order_date: '2025-01-08',
      reorder_level: 30
    },
    {
      item_id: 'IT003',
      name: 'Minibar Snacks',
      quantity: 25,
      supplier_id: 'SUP002',
      last_order_date: '2025-01-12',
      reorder_level: 40
    }
  ];

  public suppliers: Supplier[] = [
    {
      supplier_id: 'SUP001',
      name: 'Luxury Linens Co.',
      contact: '+1-555-1001',
      email: 'orders@luxurylinens.com',
      items: ['towels', 'bed sheets', 'bathrobes']
    },
    {
      supplier_id: 'SUP002',
      name: 'Tropical Snacks Ltd.',
      contact: '+1-555-1002',
      email: 'supply@tropicalsnacks.com',
      items: ['snacks', 'beverages', 'fruits']
    }
  ];

  public static getInstance(): Database {
    if (!Database.instance) {
      Database.instance = new Database();
    }
    return Database.instance;
  }

  // Business Logic Methods
  public validateBooking(roomId: string, checkIn: string, checkOut: string): boolean {
    const room = this.rooms.find(r => r.room_id === roomId);
    if (!room || room.status !== 'available') return false;

    const conflictingBooking = this.bookings.find(b => 
      b.room_id === roomId && 
      b.status !== 'cancelled' &&
      ((checkIn >= b.check_in && checkIn < b.check_out) ||
       (checkOut > b.check_in && checkOut <= b.check_out))
    );

    return !conflictingBooking;
  }

  public generateInvoice(bookingId: string): Invoice | null {
    const booking = this.bookings.find(b => b.booking_id === bookingId);
    if (!booking) return null;

    const services = this.services.filter(s => s.booking_id === bookingId);
    const servicesCost = services.reduce((sum, s) => sum + s.cost, 0);
    const subtotal = booking.total_amount + servicesCost;
    const taxes = subtotal * 0.1; // 10% tax

    const invoice: Invoice = {
      invoice_id: `I${Date.now()}`,
      booking_id: bookingId,
      total_amount: subtotal + taxes,
      taxes,
      payment_status: 'pending',
      created_date: new Date().toISOString().split('T')[0]
    };

    this.invoices.push(invoice);
    return invoice;
  }
}

export default Database;