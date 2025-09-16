import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { CartComponent } from '../cart/cart.component';

@Component({
  selector: 'app-product-list',
  imports: [CommonModule, FormsModule, CartComponent],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {
  searchTerm = '';

  products = [
    { name: 'Nike Air Max', price: 5000, stock: 5 },
    { name: 'Adidas Ultraboost', price: 6000, stock: 3 },
    { name: 'Puma RS-X', price: 4500, stock: 0 },
    { name: 'Reebok Classic', price: 4000, stock: 10 },
    { name: 'Converse All Star', price: 3500, stock: 2 }
  ];

  cart: any[] = [];

  addToCart(product: any) {
    if (product.stock > 0) {
      product.stock--;
      const inCart = this.cart.find(p => p.name === product.name);
      if (inCart) inCart.qty++;
      else this.cart.push({ name: product.name, price: product.price, qty: 1 });
    }
  }

  filteredProducts() {
    return this.products.filter(p =>
      p.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}
