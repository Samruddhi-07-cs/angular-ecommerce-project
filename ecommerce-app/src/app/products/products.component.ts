import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../cart.service';
import { ProductsService } from '../products';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {

  products: any[];

  constructor(private cart: CartService, private productsService: ProductsService, private router: Router) {
    this.products = this.productsService.getProducts();
  }

  searchTerm = signal('');
  selectedCategory = signal('');
  sortBy = signal('name');
  minPrice = signal(0);
  maxPrice = signal(100000);

  categories = ['All', 'Electronics', 'Fashion', 'Books'];

  filteredProducts = computed(() => {
    let filtered = this.products.filter(product => {
      const matchesSearch = product.name.toLowerCase().includes(this.searchTerm().toLowerCase()) ||
                           product.category.toLowerCase().includes(this.searchTerm().toLowerCase());
      const matchesCategory = this.selectedCategory() === '' || this.selectedCategory() === 'All' || product.category === this.selectedCategory();
      const matchesPrice = product.price >= this.minPrice() && product.price <= this.maxPrice();
      return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort
    filtered.sort((a, b) => {
      if (this.sortBy() === 'price-low') return a.price - b.price;
      if (this.sortBy() === 'price-high') return b.price - a.price;
      if (this.sortBy() === 'rating') return b.rating - a.rating;
      return a.name.localeCompare(b.name);
    });

    return filtered;
  });

  // 👇 THIS FUNCTION MUST BE PRESENT
  addToCart(product: any) {
    this.cart.addToCart(product);
    alert('Added to cart!');
  }

  viewDetails(product: any) {
    this.router.navigate(['/product', product.id]);
  }
}