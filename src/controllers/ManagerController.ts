import Database, { Room, Staff, InventoryItem, HousekeepingTask } from '../models/Database';
import { authController } from './AuthController';

export class ManagerController {
  private db = Database.getInstance();

  public updateRoomTariff(roomId: string, newTariff: number): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'manager') {
      return false;
    }

    const room = this.db.rooms.find(r => r.room_id === roomId);
    if (!room) {
      return false;
    }

    room.tariff = newTariff;
    return true;
  }

  public getAllRooms(): Room[] {
    return this.db.rooms;
  }

  public getAllStaff(): Staff[] {
    return this.db.staff;
  }

  public getInventory(): InventoryItem[] {
    return this.db.inventory;
  }

  public updateInventoryQuantity(itemId: string, quantity: number): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'manager') {
      return false;
    }

    const item = this.db.inventory.find(i => i.item_id === itemId);
    if (!item) {
      return false;
    }

    item.quantity = quantity;
    return true;
  }

  public orderSupplies(itemId: string, quantity: number): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'manager') {
      return false;
    }

    const item = this.db.inventory.find(i => i.item_id === itemId);
    if (!item) {
      return false;
    }

    item.quantity += quantity;
    item.last_order_date = new Date().toISOString().split('T')[0];

    return true;
  }

  public getLowStockItems(): InventoryItem[] {
    return this.db.inventory.filter(item => item.quantity <= item.reorder_level);
  }

  public assignHousekeepingTask(roomId: string, staffId: string, type: string, deadline: string): HousekeepingTask | null {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'manager') {
      return null;
    }

    const staff = this.db.staff.find(s => s.staff_id === staffId && s.role === 'housekeeper');
    const room = this.db.rooms.find(r => r.room_id === roomId);

    if (!staff || !room) {
      return null;
    }

    const task: HousekeepingTask = {
      task_id: `H${Date.now()}`,
      room_id: roomId,
      staff_id: staffId,
      status: 'pending',
      deadline,
      type
    };

    this.db.housekeepingTasks.push(task);
    return task;
  }

  public getOccupancyReport(): { 
    totalRooms: number; 
    occupiedRooms: number; 
    availableRooms: number; 
    occupancyRate: number; 
  } {
    const totalRooms = this.db.rooms.length;
    const occupiedRooms = this.db.rooms.filter(r => r.status === 'occupied').length;
    const availableRooms = this.db.rooms.filter(r => r.status === 'available').length;
    const occupancyRate = (occupiedRooms / totalRooms) * 100;

    return {
      totalRooms,
      occupiedRooms,
      availableRooms,
      occupancyRate: Math.round(occupancyRate * 100) / 100
    };
  }

  public getRevenueReport(): {
    totalRevenue: number;
    paidInvoices: number;
    pendingPayments: number;
    averageBookingValue: number;
  } {
    const paidInvoices = this.db.invoices.filter(i => i.payment_status === 'paid');
    const totalRevenue = paidInvoices.reduce((sum, inv) => sum + inv.total_amount, 0);
    const pendingPayments = this.db.invoices.filter(i => i.payment_status === 'pending').length;
    const averageBookingValue = totalRevenue / Math.max(paidInvoices.length, 1);

    return {
      totalRevenue: Math.round(totalRevenue * 100) / 100,
      paidInvoices: paidInvoices.length,
      pendingPayments,
      averageBookingValue: Math.round(averageBookingValue * 100) / 100
    };
  }

  public getHousekeepingTasks(): HousekeepingTask[] {
    return this.db.housekeepingTasks;
  }

  public createAnnouncement(message: string, targetRole?: string): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'manager') {
      return false;
    }

    // In a real app, this would save to announcements table and notify relevant staff
    console.log(`Announcement from ${currentUser.name}: ${message}` + (targetRole ? ` (Target: ${targetRole})` : ''));
    return true;
  }
}

export const managerController = new ManagerController();