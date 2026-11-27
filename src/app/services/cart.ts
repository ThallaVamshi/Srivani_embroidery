
import { Injectable } from '@angular/core';

// Product structure
export interface CartItem {
  name: string;
  price: number;
  image: string;
  quantity: number;
}

// Order structure
export interface Order {
  orderId: string;
  date: string;
  customer: {
    fullName: string;
    mobile: string;
    email: string;
    address: string;
    city: string;
    pinCode: string;
  };
  items: CartItem[];
  total: number;
  paymentMethod: string;
  status: string;
}

@Injectable({
  providedIn: 'root',
})
export class Cart {

  private readonly cartItems: CartItem[] = [];

  // Store customer orders
  private readonly orders: Order[] = [];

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

  // Get cart items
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

  // Remove a product
  removeFromCart(index: number): void {
    this.cartItems.splice(index, 1);
  }

  // Clear cart
  clearCart(): void {
    this.cartItems.length = 0;
  }

  // Count total pieces
  getCartCount(): number {
    return this.cartItems.reduce(
      (total, item) => total + item.quantity,
      0
    );
  }

  // Increase quantity
  increaseQuantity(index: number): void {
    if (this.cartItems[index]) {
      this.cartItems[index].quantity++;
    }
  }

  // Decrease quantity
  decreaseQuantity(index: number): void {
    if (
      this.cartItems[index] &&
      this.cartItems[index].quantity > 1
    ) {
      this.cartItems[index].quantity--;
    }
  }

  // Save a new order
  saveOrder(order: Order): void {
    this.orders.push(order);
  }

  // Get all saved orders
  getOrders(): Order[] {
    return this.orders;
  }

  // Find an order by ID
  getOrderById(orderId: string): Order | undefined {
    return this.orders.find(
      order => order.orderId === orderId
    );
  }
}
