import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})
export class CartComponent {

  constructor(private cart: CartService) {}

  get items() {
    return this.cart.getItems();
  }

  removeFromCart(index: number) {
    this.cart.removeItem(index);
  }

  increaseQuantity(index: number) {
    this.cart.increaseQuantity(index);
  }

  decreaseQuantity(index: number) {
    this.cart.decreaseQuantity(index);
  }

  getTotal() {
    return this.cart.getTotal();
  }

  getSubtotal() {
    return this.cart.getSubtotal();
  }
}