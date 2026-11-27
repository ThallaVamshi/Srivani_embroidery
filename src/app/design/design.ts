
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-design',
  imports: [RouterLink, FormsModule],
  templateUrl: './design.html',
  styleUrl: './design.css',
})
export class Design {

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

  // Product Categories

  categories = [
    'All',
    'Floral',
    'Peacock',
    'Bridal',
    'Traditional'
  ];

  selectedCategory = 'All';

  // Filter Products by Category

  get filteredDesigns() {

    if (this.selectedCategory === 'All') {
      return this.designs;
    }

    return this.designs.filter(
      design => design.category === this.selectedCategory
    );

  }

  // Select Category

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  // Search Products

  searchText = '';

  get searchedDesigns() {

    return this.filteredDesigns.filter(design =>
      design.name.toLowerCase().includes(
        this.searchText.trim().toLowerCase()
      )
    );

  }

}
