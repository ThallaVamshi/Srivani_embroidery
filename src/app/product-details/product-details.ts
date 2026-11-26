import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Cart } from '../services/cart';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  productName = '';

  selectedDesign: any;

  cartMessage = '';

 addToCart() {
  this.cartService.addToCart(this.selectedDesign);

  this.cartMessage =
    this.selectedDesign.name + ' added to cart successfully!';
}

  designs = [
    {
      name: 'Floral Embroidery',
      price: 500,
      image: 'https://placehold.co/300x200?text=Floral'
    },
    {
      name: 'Peacock Embroidery',
      price: 800,
      image: 'https://placehold.co/300x200?text=Peacock'
    },
    {
      name: 'Bridal Embroidery',
      price: 1200,
      image: 'https://placehold.co/300x200?text=Bridal'
    },
    {
      name: 'Leaf Embroidery',
      price: 350,
      image: 'https://placehold.co/300x200?text=Leaf'
    }
  ];

  constructor(
  private route: ActivatedRoute,
  private cartService: Cart
) {

    this.productName =
      decodeURIComponent(
        this.route.snapshot.paramMap.get('name') ?? ''
      );

    console.log('Product name from URL:', this.productName);

    this.selectedDesign = this.designs.find(
      design =>
        design.name.trim().toLowerCase() ===
        this.productName.trim().toLowerCase()
    );

    console.log('Selected product:', this.selectedDesign);
  }
}