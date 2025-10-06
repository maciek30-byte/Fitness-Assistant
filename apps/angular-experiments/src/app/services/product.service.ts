import { inject, Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Product } from '../../components/product-card/product-card.types';
import { finalize } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService {
  httpService = inject(HttpClient);
  productsList = signal<Product[]>([]);
  isLoading = signal<boolean>(false);
  error = signal<null | string>(null);

  fetchAllProducts() {
    this.isLoading.set(true);

    this.httpService
      .get<Product[]>('./public/api/products')
      .pipe(finalize(() => this.isLoading.set(false)))
      .subscribe({
        next: (data) => this.productsList.set(data),
        error: (error) => this.error.set(error),
      });
  }
}
