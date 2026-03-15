import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login';
import { ProductsComponent } from './components/products/products';
import { StockComponent } from './components/stock/stock';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  { path: 'products', component: ProductsComponent },
  { path: 'stock', component: StockComponent }
];