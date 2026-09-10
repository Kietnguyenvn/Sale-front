import { Component } from '@angular/core';
import { ProductService, Product } from '../product.service';

@Component({
  selector: 'app-product-edit',
  templateUrl: './product-edit.component.html'
})
export class ProductEditComponent {
  product: Product = { id:0, name:'', price:0 };

  constructor(private productService: ProductService) {}

  save() {
    this.productService.addProduct(this.product).subscribe();
  }
}
export class ProductEditComponent {
  product: Product = { id:0, name:'', price:0 };

  constructor(private productService: ProductService) {}

  save() {
    this.productService.addProduct(this.product).subscribe();
  }
}
