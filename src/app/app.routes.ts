import { Routes } from '@angular/router';
import { HomepageComponent } from './homepage/homepage';
import { ProductsComponent } from './products/products.component';
import { CartComponent } from './cart.component/cart.component';
import { ProductDetailsComponent } from './product-details/product-details';
import { LoginComponent } from './login/login';

export const routes: Routes = [
  { path: '', component: HomepageComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'product/:id', component: ProductDetailsComponent },
  { path: 'cart', component: CartComponent },
  { path: 'login', component: LoginComponent }
];