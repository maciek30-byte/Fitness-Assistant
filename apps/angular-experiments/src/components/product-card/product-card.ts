import { ChangeDetectionStrategy, Component, inject, input, output } from '@angular/core';
import { CartService } from '../products-list/products';
import { Product } from './product-card.types';

export const DEFAULT_PRODUCT_IMAGE =
  'https://images.unsplash.com/photo-1505740106531-4243f3831c78?w=400';

@Component({
  selector: 'app-product-card',
  imports: [],
  templateUrl: './product-card.html',
  styleUrl: './product-card.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductCard {
  productService = inject(CartService);

  product = input.required<Product>()
  clickEmitter = output<number>()

  addToCart() {
    this.productService.addToCart(this.product())
  }

  handleProductClick(){
    this.clickEmitter.emit(this.product().id)
  }
}
