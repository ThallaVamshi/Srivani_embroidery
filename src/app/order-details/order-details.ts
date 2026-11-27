
import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Cart, Order } from '../services/cart';

@Component({
  selector: 'app-order-details',
  imports: [RouterLink],
  templateUrl: './order-details.html',
  styleUrl: './order-details.css',
})
export class OrderDetails {

  private route = inject(ActivatedRoute);
  private cartService = inject(Cart);

  order: Order | undefined;

  constructor() {
    const orderId = this.route.snapshot.paramMap.get('orderId');

    if (orderId) {
      this.order = this.cartService.getOrderById(orderId);
    }
  }
}
