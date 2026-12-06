import { Routes } from '@angular/router';

export const ADMIN_ROUTES: Routes = [
  { path: '', loadComponent: () => import('./features/dashboard/dashboard.component').then(m => m.DashboardComponent) },
  { path: 'inventory',   loadComponent: () => import('./features/inventory/inventory.component').then(m => m.InventoryComponent) },
];

export const routes: Routes = ADMIN_ROUTES;
