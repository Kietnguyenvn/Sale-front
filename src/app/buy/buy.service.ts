import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class BuyService {
  private baseUrl = 'http://localhost:5000/api/v1/buy';

  constructor(private http: HttpClient) {}

  buy(productId:number, quantity:number): Observable<any> {
    return this.http.post(this.baseUrl, { productId, quantity }, { withCredentials: true });
  }
}
