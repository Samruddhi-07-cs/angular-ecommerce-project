import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ProductsService {

  products = [
    {
      id: 1,
      name: 'Laptop',
      price: 50000,
      originalPrice: 60000,
      image: 'https://picsum.photos/400/300?random=1',
      images: [
        'https://picsum.photos/400/300?random=1',
        'https://picsum.photos/400/300?random=2',
        'https://picsum.photos/400/300?random=3'
      ],
      rating: 4.5,
      discount: 17,
      category: 'Electronics',
      description: 'High-performance laptop with latest processor and ample storage.',
      features: ['16GB RAM', '512GB SSD', 'Intel i7', '15.6" Display']
    },
    {
      id: 2,
      name: 'Mobile',
      price: 20000,
      originalPrice: 25000,
      image: 'https://picsum.photos/400/300?random=4',
      images: [
        'https://picsum.photos/400/300?random=4',
        'https://picsum.photos/400/300?random=5',
        'https://picsum.photos/400/300?random=6'
      ],
      rating: 4.2,
      discount: 20,
      category: 'Electronics',
      description: 'Smartphone with advanced camera and long battery life.',
      features: ['128GB Storage', '48MP Camera', '5000mAh Battery', '6.5" Display']
    },
    {
      id: 3,
      name: 'Headphones',
      price: 2000,
      originalPrice: 3000,
      image: 'https://picsum.photos/400/300?random=7',
      images: [
        'https://picsum.photos/400/300?random=7',
        'https://picsum.photos/400/300?random=8',
        'https://picsum.photos/400/300?random=9'
      ],
      rating: 4.0,
      discount: 33,
      category: 'Electronics',
      description: 'Wireless headphones with noise cancellation.',
      features: ['Noise Cancellation', '30hr Battery', 'Bluetooth 5.0', 'Comfortable Fit']
    },
    {
      id: 4,
      name: 'T-Shirt',
      price: 1500,
      originalPrice: 2000,
      image: 'https://picsum.photos/400/300?random=10',
      images: [
        'https://picsum.photos/400/300?random=10',
        'https://picsum.photos/400/300?random=11',
        'https://picsum.photos/400/300?random=12'
      ],
      rating: 4.3,
      discount: 25,
      category: 'Fashion',
      description: 'Comfortable cotton t-shirt available in multiple colors.',
      features: ['100% Cotton', 'Machine Washable', 'Multiple Sizes', 'Various Colors']
    },
    {
      id: 5,
      name: 'Jeans',
      price: 3000,
      originalPrice: 4000,
      image: 'https://picsum.photos/400/300?random=13',
      images: [
        'https://picsum.photos/400/300?random=13',
        'https://picsum.photos/400/300?random=14',
        'https://picsum.photos/400/300?random=15'
      ],
      rating: 4.1,
      discount: 25,
      category: 'Fashion',
      description: 'Classic denim jeans with perfect fit.',
      features: ['Denim Fabric', 'Slim Fit', 'Multiple Sizes', 'Durable']
    },
    {
      id: 6,
      name: 'Book',
      price: 500,
      originalPrice: 600,
      image: 'https://picsum.photos/400/300?random=16',
      images: [
        'https://picsum.photos/400/300?random=16',
        'https://picsum.photos/400/300?random=17',
        'https://picsum.photos/400/300?random=18'
      ],
      rating: 4.7,
      discount: 17,
      category: 'Books',
      description: 'Bestselling novel with engaging storyline.',
      features: ['Paperback', '300 Pages', 'Author Biography', 'Reviews']
    }
  ];

  getProducts() {
    return this.products;
  }

  getProductById(id: number) {
    return this.products.find(product => product.id === id);
  }
}
