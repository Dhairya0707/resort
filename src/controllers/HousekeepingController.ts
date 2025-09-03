import Database, { HousekeepingTask, Room } from '../models/Database';
import { authController } from './AuthController';

export class HousekeepingController {
  private db = Database.getInstance();

  public getMyTasks(): HousekeepingTask[] {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'housekeeper') {
      return [];
    }

    return this.db.housekeepingTasks.filter(t => t.staff_id === currentUser.id);
  }

  public updateTaskStatus(taskId: string, status: HousekeepingTask['status']): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'housekeeper') {
      return false;
    }

    const task = this.db.housekeepingTasks.find(t => 
      t.task_id === taskId && t.staff_id === currentUser.id
    );

    if (!task) {
      return false;
    }

    task.status = status;

    // If task is completed, update room housekeeping status
    if (status === 'completed') {
      const room = this.db.rooms.find(r => r.room_id === task.room_id);
      if (room) {
        room.housekeeping_status = 'clean';
      }
    } else if (status === 'in-progress') {
      const room = this.db.rooms.find(r => r.room_id === task.room_id);
      if (room) {
        room.housekeeping_status = 'in-progress';
      }
    }

    return true;
  }

  public updateRoomStatus(roomId: string, housekeepingStatus: Room['housekeeping_status']): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'housekeeper') {
      return false;
    }

    const room = this.db.rooms.find(r => r.room_id === roomId);
    if (!room) {
      return false;
    }

    room.housekeeping_status = housekeepingStatus;
    return true;
  }

  public acceptTask(taskId: string): boolean {
    const currentUser = authController.getCurrentUser();
    if (!currentUser || currentUser.role !== 'housekeeper') {
      return false;
    }

    const task = this.db.housekeepingTasks.find(t => 
      t.task_id === taskId && t.staff_id === currentUser.id
    );

    if (!task || task.status !== 'pending') {
      return false;
    }

    task.status = 'in-progress';
    return true;
  }

  public getRoomsNeedingAttention(): Room[] {
    return this.db.rooms.filter(r => 
      r.housekeeping_status === 'dirty' || r.status === 'maintenance'
    );
  }

  public getTodaysTasks(): HousekeepingTask[] {
    const today = new Date().toISOString().split('T')[0];
    const currentUser = authController.getCurrentUser();
    
    if (!currentUser || currentUser.role !== 'housekeeper') {
      return [];
    }

    return this.db.housekeepingTasks.filter(t => 
      t.staff_id === currentUser.id && 
      t.deadline.startsWith(today)
    );
  }
}

export const housekeepingController = new HousekeepingController();