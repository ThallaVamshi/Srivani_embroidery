import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-design',
  imports: [RouterLink],
  templateUrl: './design.html',
  styleUrl: './design.css',
})
export class Design {

  designs = [
  { name: 'Floral Embroidery', price: 500, image: 'https://placehold.co/300x200?text=Floral' },
  { name: 'Peacock Embroidery', price: 800, image: 'https://placehold.co/300x200?text=Peacock' },
  { name: 'Bridal Embroidery', price: 1200, image: 'https://placehold.co/300x200?text=Bridal' },
  { name: 'Leaf Embroidery', price: 350, image: 'https://placehold.co/300x200?text=Leaf' }
];

}