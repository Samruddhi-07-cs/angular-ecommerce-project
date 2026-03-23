import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrls: ['./products.component.css']
})
export class ProductsComponent {

  constructor(private cart: CartService) {}

  products = [
    {
      name: 'Laptop',
      price: 50000,
      image: 'https://picsum.photos/150'
    },
    {
      name: 'Mobile',
      price: 20000,
      image: 'https://picsum.photos/150'
    },
    {
      name: 'Headphones',
      price: 2000,
      image: 'https://picsum.photos/150'
    }
  ];

  

}