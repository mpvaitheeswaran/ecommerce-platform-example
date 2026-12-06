import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService, Role } from '../core/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  template: `
    <h2>Demo login</h2>
    <button (click)="go('CUSTOMER','/shop')">Customer</button>
    <button (click)="go('SELLER','/seller')">Seller</button>
    <button (click)="go('ADMIN','/admin')">Admin</button>`,
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);
  go(role: Role, url: string) { this.auth.loginAs(role); this.router.navigateByUrl(url); }
}