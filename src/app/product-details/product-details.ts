import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { ProductsService } from '../products';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-product-details',
  imports: [CommonModule],
  templateUrl: './product-details.html',
  styleUrl: './product-details.css',
})
export class ProductDetailsComponent implements OnInit {
  product: any;
  selectedImage: string = '';

  constructor(
    private route: ActivatedRoute,
    private productsService: ProductsService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    const id = +this.route.snapshot.params['id'];
    this.product = this.productsService.getProductById(id);
    if (this.product) {
      this.selectedImage = this.product.images[0];
    }
  }

  selectImage(image: string) {
    this.selectedImage = image;
  }

  addToCart() {
    this.cartService.addToCart(this.product);
    alert('Added to cart!');
  }
}
