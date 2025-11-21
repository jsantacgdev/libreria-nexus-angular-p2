import { Routes } from '@angular/router';
import { LandingComponent } from './components/landing/landing.component';
import { SearchComponent } from './components/search/search.component';
import { CartComponent } from './components/cart/cart.component';
import { CafeteriaProductsComponent } from './components/cafeteria-products/cafeteria-products.component';
import { CheckoutComponent } from './components/checkout/checkout.component';
import { ContactComponent } from './components/contact/contact.component';

export const routes: Routes = [
  { path: '', component: LandingComponent },
  { path: 'buscar', component: SearchComponent },
  { path: 'carrito', component: CartComponent },
  { path: 'cafeteria', component: CafeteriaProductsComponent },
  { path: 'checkout', component: CheckoutComponent },
  { path: 'contacto', component: ContactComponent },
  { path: '**', redirectTo: '' }
];