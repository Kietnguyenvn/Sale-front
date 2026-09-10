import { Component } from '@angular/core';
import { BuyService } from './buy.service';

@Component({
  selector: 'app-buy',
  templateUrl: './buy.component.html'
})
export class BuyComponent {
  productId = 0;
  quantity = 1;

  constructor(private buyService: BuyService) {}

  buy() {
    this.buyService.buy(this.productId, this.quantity).subscribe();
  }
}
this.buyService.buy(this.productId, this.quantity).subscribe();
