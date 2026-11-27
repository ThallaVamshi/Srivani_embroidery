
import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Cart, Order } from '../services/cart';

@Component({
  selector: 'app-order-history',
  imports: [RouterLink],
  templateUrl: './order-history.html',
  styleUrl: './order-history.css',
})
export class OrderHistory {

  private cartService = inject(Cart);

  orders: Order[] = [];

  constructor() {
    this.loadOrders();
  }

  loadOrders(): void {
    this.orders = this.cartService.getOrders();
  }
}
