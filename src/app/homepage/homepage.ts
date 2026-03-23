import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-homepage',
  imports: [CommonModule, RouterLink],
  templateUrl: './homepage.html',
  styleUrl: './homepage.css',
})
export class HomepageComponent {
  categories = [
    { name: 'Electronics', icon: '📱', count: 120 },
    { name: 'Fashion', icon: '👕', count: 85 },
    { name: 'Home & Garden', icon: '🏠', count: 60 },
    { name: 'Sports', icon: '⚽', count: 45 },
    { name: 'Books', icon: '📚', count: 30 },
    { name: 'Beauty', icon: '💄', count: 25 }
  ];

  featuredProducts = [
    { name: 'Wireless Headphones', price: 2999, originalPrice: 3999, image: 'https://picsum.photos/200/200?random=1', rating: 4.5, discount: 25 },
    { name: 'Smart Watch', price: 4999, originalPrice: 6999, image: 'https://picsum.photos/200/200?random=2', rating: 4.2, discount: 29 },
    { name: 'Gaming Laptop', price: 79999, originalPrice: 99999, image: 'https://picsum.photos/200/200?random=3', rating: 4.8, discount: 20 },
    { name: 'Running Shoes', price: 3499, originalPrice: 4999, image: 'https://picsum.photos/200/200?random=4', rating: 4.3, discount: 30 }
  ];
}
