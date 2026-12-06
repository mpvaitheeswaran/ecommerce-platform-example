import { Routes } from '@angular/router';
import { loadRemoteModule } from '@angular-architects/native-federation';
import { authGuard, roleGuard } from './core/guards';

export const routes: Routes = [
  { path: 'seller', canActivate: [roleGuard('SELLER')],
    loadChildren: () => loadRemoteModule('mfe-seller', './routes').then(m => m.SELLER_ROUTES) },
  { path: 'admin', canActivate: [roleGuard('ADMIN')],
    loadChildren: () => loadRemoteModule('mfe-admin', './routes').then(m => m.ADMIN_ROUTES) },
  { path: 'shop',    loadComponent: () => import('./react-host/storefront-host.component').then(m => m.StorefrontHost) },
  { path: 'account', canActivate: [authGuard],
    loadComponent: () => import('./react-host/account-host.component').then(m => m.AccountHost) },
  { path: '', pathMatch: 'full', redirectTo: 'shop' },
  { path: 'login', loadComponent: () => import('./pages/login.component').then(m => m.LoginComponent) }
];