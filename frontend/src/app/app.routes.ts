import { Routes } from '@angular/router';
import { Design } from './design/design';
import { Home } from './home/home';
import { CartComponent } from './cart/cart';
import { ProductDetails } from './product-details/product-details';
import {Checkout}from './checkout/checkout';
import { OrderHistory } from './order-history/order-history';
import { OrderDetails } from './order-details/order-details';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { PrivacyPolicy } from './privacy-policy/privacy-policy';
import { TermsConditions } from './terms-conditions/terms-conditions';
import {ShippingDelivery} from './shipping-delivery/shipping-delivery';
import { ReturnRefund } from './return-refund/return-refund';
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
},
{
  path: 'orders',
  component: OrderHistory
},
{ path: 'order/:orderId',
   component: OrderDetails },
{ path: 'about', 
  component: About },
{path:'contact',
  component:Contact},
{path:'privacy-policy',
  component:PrivacyPolicy},
{path:'terms-conditions',
  component:TermsConditions},
{path:'shipping-delivery',
  component:ShippingDelivery},
  { path: 'return-refund', 
    component: ReturnRefund },

];