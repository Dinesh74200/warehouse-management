import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-stock',
  imports: [CommonModule, FormsModule],
  templateUrl: './stock.html',
  styleUrl: './stock.css',
})
export class StockComponent implements OnInit {
  stocks: any[] = [];
  products: any[] = [];
  selectedProductId = '';
  movementType = 'IN';
  quantity = 0;

  constructor(private router: Router, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.loadProducts();
    this.loadStock();
  }

  loadProducts() {
    fetch('http://localhost:8080/api/products')
      .then(res => res.json())
      .then(data => {
        this.products = [...data];
        console.log('Products loaded:', this.products);
        this.cdr.detectChanges();
      })
      .catch(err => console.error('Error loading products:', err));
  }

  loadStock() {
    fetch('http://localhost:8080/api/stock')
      .then(res => res.json())
      .then(data => {
        this.stocks = [...data];
        console.log('Stock loaded:', this.stocks);
        this.cdr.detectChanges();
      })
      .catch(err => console.error('Error loading stock:', err));
  }

  addStockMovement() {
    if (!this.selectedProductId) {
      alert('Please select a product!');
      return;
    }
    if (this.quantity <= 0) {
      alert('Please enter a valid quantity!');
      return;
    }
    const url = `http://localhost:8080/api/stock/${this.selectedProductId}?type=${this.movementType}&quantity=${this.quantity}`;
    fetch(url, { method: 'POST' })
      .then(res => res.json())
      .then(() => {
        this.loadStock();
        this.loadProducts();
        this.quantity = 0;
        this.selectedProductId = '';
        this.cdr.detectChanges();
        alert('Stock movement saved successfully!');
      })
      .catch(err => console.error('Error saving stock:', err));
  }

  goToProducts() {
    this.router.navigate(['/products']);
  }

  logout() {
    this.router.navigate(['/login']);
  }
}