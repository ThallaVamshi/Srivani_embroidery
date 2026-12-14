
import { Component } from '@angular/core';
import { Cart } from '../services/cart';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [RouterLink],
  templateUrl: './cart.html',
  styleUrl: './cart.css',
})
export class CartComponent {

  cartItems: any[] = [];

  constructor(private cartService: Cart) {

    this.cartItems = this.cartService.getCartItems();

  }

  getTotal(): number {

    return this.cartService.getTotal();

  }

  getCartCount(): number {

    return this.cartService.getCartCount();

  }

  removeItem(index: number): void {

    this.cartService.removeFromCart(index);

  }

  clearCart(): void {

    this.cartService.clearCart();

  }

  increaseQuantity(index: number): void {

    this.cartService.increaseQuantity(index);

  }

  decreaseQuantity(index: number): void {

    this.cartService.decreaseQuantity(index);

  }

}
