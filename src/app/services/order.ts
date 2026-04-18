import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  getOrders() {
    return [
      { id: 1, name: 'Laptop', price: 75000, date: new Date(), status: 1 },
      { id: 2, name: 'Mobile', price: 25000, date: new Date(), status: 2 },
      { id: 3, name: 'Headphones', price: 3000, date: new Date(), status: 3 }
    ];
  }
}