import { Routes } from '@angular/router';

export const SELLER_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'products', loadComponent: () => import('./features/products/product-list.component').then(m => m.ProductListComponent) },
  { path: 'orders',   loadComponent: () => import('./features/orders/orders.component').then(m => m.OrdersComponent) },
];

export const routes: Routes = SELLER_ROUTES;