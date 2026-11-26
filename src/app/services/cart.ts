
import { Injectable } from '@angular/core';

export interface CartItem {
  name: string;
  price: number;
  image: string;
  quantity: number;
}

@Injectable({
  providedIn: 'root',
})
export class Cart {
  private readonly cartItems: CartItem[] = [];

  // Add a product or increase its quantity
  addToCart(item: Omit<CartItem, 'quantity'>): void {
    const existingItem = this.cartItems.find(
      cartItem => cartItem.name === item.name
    );

    if (existingItem) {
      existingItem.quantity++;
    } else {
      this.cartItems.push({
        ...item,
        quantity: 1,
      });
    }
  }

  getCartItems(): CartItem[] {
    return this.cartItems;
  }

  // Calculate total price
  getTotal(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.price * item.quantity,
      0
    );
  }

  removeFromCart(index: number): void {
    this.cartItems.splice(index, 1);
  }

  clearCart(): void {
    this.cartItems.length = 0;
  }

  // Count total pieces, not just different products
  getCartCount(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  increaseQuantity(index: number): void {
  this.cartItems[index].quantity++;
}

decreaseQuantity(index: number): void {
  if (this.cartItems[index].quantity > 1) {
    this.cartItems[index].quantity--;
  }
}
}
