
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Cart, Order } from '../services/cart';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule, RouterLink],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  private cartService = inject(Cart);

  cartItems = this.cartService.getCartItems();

  customer = {
    fullName: '',
    mobile: '',
    email: '',
    address: '',
    city: '',
    pinCode: '',
    paymentMethod: 'COD'
  };

  orderMessage = '';

  orderId = '';

  getTotal(): number {

    return this.cartService.getTotal();

  }

  getCartCount(): number {

    return this.cartService.getCartCount();

  }

  placeOrder(): void {

    if (this.cartItems.length === 0) {

      this.orderMessage = 'Your cart is empty!';

      return;

    }

    // Create a new order

    const newOrder: Order = {

      orderId: 'SV' + Date.now(),

      date: new Date().toLocaleDateString('en-IN'),

      customer: { ...this.customer },

      items: this.cartItems.map(item => ({ ...item })),

      total: this.getTotal(),

      paymentMethod: this.customer.paymentMethod,

      status: 'Pending'

    };

    // Save order

    this.cartService.saveOrder(newOrder);

    this.orderId = newOrder.orderId;

    this.orderMessage =
      'Your order has been placed successfully!';

    console.log('Saved Order:', newOrder);

    // Clear shopping cart

    this.cartService.clearCart();

    this.cartItems = [];

  }

}
