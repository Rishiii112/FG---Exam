import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './cart.component.html',
})
export class CartComponent {
  @Input() cart: any[] = [];

  totalItems() {
    return this.cart.reduce((sum, item) => sum + item.qty, 0);
  }
}
