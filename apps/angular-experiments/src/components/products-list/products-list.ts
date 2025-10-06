import { Component, inject, OnInit } from '@angular/core';
import { Product } from '../product-card/product-card.types';
import { CartService } from './products';
import { ProductCard } from '../product-card/product-card';
import { ProductService } from '../../app/services/product.service';

@Component({
  selector: 'app-products-list',
  imports: [ProductCard],
  templateUrl: './products-list.html',
  styleUrl: './products-list.scss',
})
export class ProductsList implements OnInit {
  cartService = inject(CartService);
  productService = inject(ProductService);

  ngOnInit() {
    this.productService.fetchAllProducts();
  }

  onProductClick(id: Product['id']) {
    console.log('123 this is clicked id', id);
  }
}
