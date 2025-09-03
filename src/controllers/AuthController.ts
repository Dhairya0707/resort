import Database, { Guest, Staff } from "../models/Database";

export interface User {
  id: string;
  name: string;
  role: "guest" | "receptionist" | "manager" | "housekeeper";
  email?: string;
}

export class AuthController {
  private static currentUser: User | null = null;
  private db = Database.getInstance();

  public login(username: string, password: string): User | null {
    // Check guests
    const guest = this.db.guests.find(
      (g) =>
        g.login_cred.username === username && g.login_cred.password === password
    );

    if (guest) {
      AuthController.currentUser = {
        id: guest.guest_id,
        name: guest.name,
        role: "guest",
        email: guest.email,
      };
      return AuthController.currentUser;
    }

    // Check staff
    const staff = this.db.staff.find(
      (s) =>
        s.login_cred.username === username && s.login_cred.password === password
    );

    if (staff) {
      AuthController.currentUser = {
        id: staff.staff_id,
        name: staff.name,
        role: staff.role,
      };
      return AuthController.currentUser;
    }

    return null;
  }

  public logout(): void {
    AuthController.currentUser = null;
  }

  public getCurrentUser(): User | null {
    return AuthController.currentUser;
  }

  public isAuthenticated(): boolean {
    return AuthController.currentUser !== null;
  }

  public hasRole(role: string): boolean {
    return AuthController.currentUser?.role === role;
  }

  public registerGuest(guestData: Omit<Guest, "guest_id">): Guest | null {
    // Check if email already exists
    const existingGuest = this.db.guests.find(
      (g) => g.email === guestData.email
    );
    if (existingGuest) {
      return null;
    }

    const newGuest: Guest = {
      ...guestData,
      guest_id: `G${Date.now().toString().slice(-3)}`,
    };

    this.db.guests.push(newGuest);
    return newGuest;
  }

  public resetPassword(email: string): boolean {
    // In a real app, this would send an email with reset token
    const guest = this.db.guests.find((g) => g.email === email);
    if (guest) {
      // Simulate password reset
      guest.login_cred.password = "temp123";
      return true;
    }

    const staff = this.db.staff.find((s) => s.contact.includes(email));
    if (staff) {
      staff.login_cred.password = "temp123";
      return true;
    }

    return false;
  }
}

export const authController = new AuthController();
