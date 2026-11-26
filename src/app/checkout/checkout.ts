
import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Cart } from '../services/cart';

@Component({
  selector: 'app-checkout',
  imports: [FormsModule],
  templateUrl: './checkout.html',
  styleUrl: './checkout.css',
})
export class Checkout {

  private cartService = inject(Cart);
  private router = inject(Router);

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

  placeOrder() {

    console.log('Place Order function called!');

    if (this.cartItems.length === 0) {
      this.orderMessage = 'Your cart is empty!';
      return;
    }

    this.orderId = 'SV' + Date.now();

    console.log('Order ID:', this.orderId);
    console.log('Customer Details:', this.customer);
    console.log('Ordered Products:', this.cartItems);
    console.log('Total Amount:', this.getTotal());

    this.orderMessage = 'Your order has been placed successfully!';

    // Clear cart after successful order
    this.cartService.clearCart();

    // Update local cart display
    this.cartItems = [];
  }
}
