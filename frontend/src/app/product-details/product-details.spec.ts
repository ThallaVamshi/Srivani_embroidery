import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-product-details',
  imports: [],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetails {

  productName = '';

  selectedDesign: any;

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

  constructor(private route: ActivatedRoute) {

    this.productName =
  this.route.snapshot.paramMap.get('name') ?? '';

    this.selectedDesign = this.designs.find(
  design => design.name === this.productName
);

  }
}