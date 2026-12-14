
import { Component } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { Cart } from '../services/cart';

@Component({
  selector: 'app-product-details',
  imports: [RouterLink],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  productName = '';

  selectedDesign: any;

  cartMessage = '';

  // Product Information

  designs = [
    {
      name: 'Floral Embroidery',
      price: 500,
      image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=600',
      category: 'Floral'
    },
    {
      name: 'Peacock Embroidery',
      price: 800,
      image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600',
      category: 'Peacock'
    },
    {
      name: 'Bridal Embroidery',
      price: 1200,
      image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?w=600',
      category: 'Bridal'
    },
    {
      name: 'Leaf Embroidery',
      price: 350,
      image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=600',
      category: 'Traditional'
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

    this.selectedDesign = this.designs.find(
      design =>
        design.name.trim().toLowerCase() ===
        this.productName.trim().toLowerCase()
    );

  }

  // Add Product to Cart

  addToCart(): void {

    if (!this.selectedDesign) {
      return;
    }

    this.cartService.addToCart(this.selectedDesign);

    this.cartMessage =
      this.selectedDesign.name +
      ' added to cart successfully!';

  }

}
