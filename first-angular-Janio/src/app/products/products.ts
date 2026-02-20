// products.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './products.html',
  styleUrl: './products.css'
})
export class ProductsComponent {

  products = [
    { name: 'Laptop',     price: 45000, available: true,  category: 'Electronics' },
    { name: 'Phone',      price: 15000, available: false, category: 'Electronics' },
    { name: 'Headphones', price: 2000,  available: true,  category: 'Accessories' },
    { name: 'Keyboard',   price: 1200,  available: true,  category: 'Accessories' },
    { name: 'Monitor',    price: 12000, available: true,  category: 'Electronics' },
    { name: 'Mouse',      price: 800,   available: false, category: 'Accessories' }
  ];

  cartItems: { name: string; price: number; available: boolean; category: string }[] = [];
  cartCount: number = 0;
  cartTotal: number = 0;
  showCart: boolean = false;

  addToCart(product: { name: string; price: number; available: boolean; category: string }): void {
    alert(product.name + ' added to cart!');
    this.cartItems.push(product);
    this.cartCount++;
    this.cartTotal += product.price;
  }

  toggleCart(): void {
    this.showCart = !this.showCart;
  }
}