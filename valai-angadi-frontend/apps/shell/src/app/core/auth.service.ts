import { Injectable, signal } from '@angular/core';

export type Role = 'CUSTOMER' | 'SELLER' | 'ADMIN';

@Injectable({ providedIn: 'root' })
export class AuthService {
  readonly user = signal<{ name: string; role: Role } | null>(null);
  isLoggedIn = () => this.user() !== null;
  hasRole = (r: Role) => this.user()?.role === r;
  loginAs(role: Role) { this.user.set({ name: 'Demo ' + role, role }); }
  logout() { this.user.set(null); }
}