import { Routes } from '@angular/router';
import { Design } from './design/design';
import { Home } from './home/home';
import { CartComponent } from './cart/cart';
import { ProductDetails } from './product-details/product-details';
import {Checkout}from './checkout/checkout';

export const routes: Routes = [
  {
    path: '',
    component: Home
  },
  {
    path: 'designs',
    component: Design
  },
  {
  path: 'product/:name',
  component: ProductDetails
},
{
  path: 'cart',
  component: CartComponent
},
{
  path:'checkout',
  component:Checkout
}

];