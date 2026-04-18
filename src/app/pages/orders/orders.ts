import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; // 🔥 ADD THIS
import { OrderStatusPipe } from '../../pipes/order-status-pipe';

@Component({
  selector: 'app-orders',
  standalone: true,
  imports: [CommonModule, OrderStatusPipe, RouterLink], // 🔥 ADD RouterLink HERE
  templateUrl: './orders.html',
  styleUrls: ['./orders.css']
})
export class Orders {
  orders = [
    { id: 1, name: 'Laptop', price: 75000, date: new Date(), status: 1 },
    { id: 2, name: 'Mobile', price: 25000, date: new Date(), status: 2 },
    { id: 3, name: 'Headphones', price: 3000, date: new Date(), status: 3 },
    { id: 4, name: 'Smart Watch', price: 8000, date: new Date(), status: 1 },
  { id: 5, name: 'Tablet', price: 15000, date: new Date(), status: 2 },
  { id: 6, name: 'Camera', price: 45000, date: new Date(), status: 3 },
  { id: 7, name: 'Bluetooth Speaker', price: 2000, date: new Date(), status: 1 },
  { id: 8, name: 'Keyboard', price: 1200, date: new Date(), status: 2 },
  { id: 9, name: 'Mouse', price: 800, date: new Date(), status: 3 },
  { id: 10, name: 'Monitor', price: 18000, date: new Date(), status: 1 }
  ];
}