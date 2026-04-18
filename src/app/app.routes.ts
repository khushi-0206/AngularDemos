import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Orders } from './pages/orders/orders';

export const routes = [
  { path: '', component: Home },
  { path: 'orders', component: Orders }
];