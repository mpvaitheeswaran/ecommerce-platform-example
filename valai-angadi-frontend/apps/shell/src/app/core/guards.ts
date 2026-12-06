import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService, Role } from './auth.service';

export const authGuard: CanActivateFn = () =>
  inject(AuthService).isLoggedIn() ? true : inject(Router).createUrlTree(['/login']);

export const roleGuard = (role: Role): CanActivateFn => () =>
  inject(AuthService).hasRole(role) ? true : inject(Router).createUrlTree(['/login']);