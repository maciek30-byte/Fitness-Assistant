import { Injectable, signal } from '@angular/core';
import { Product } from '../product-card/product-card.types';
import { MOCK_PRODUCTS } from '../../mocks/mocksProductsItem';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  cart = signal<Product[]>(MOCK_PRODUCTS)

  addToCart(product: Product) {
    this.cart.update((prev)=>[...prev, product]);
  }

}
