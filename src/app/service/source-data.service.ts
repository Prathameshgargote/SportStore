import { Injectable } from '@angular/core';
import { Iproduct } from '../model/product';
import { from, Observable, tap } from 'rxjs';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class SourceDataService {
  token: string = ''
  LogIn_URL = `http://localhost:3500/login`
  BASE_Url = `http://localhost:3500/products`
  constructor(
    private _http: HttpClient
  ) { }


  // private products: Iproduct[] = [
  //   { id: 1, name: "Product 1", category: "Category 1", description: "Product 1 (Category 1)", price: 100 },
  //   { id: 2, name: "Product 2", category: "Category 1", description: "Product 2 (Category 1)", price: 100 },

  // ];


  // getProducts(): Observable<Iproduct[]> {
  //   return from([this.products]);
  // }

  GetProduct(): Observable<Iproduct[]> {
    return this._http.get<Iproduct[]>(this.BASE_Url)
  }




  // Authentication method
  authenticate(obj: any): Observable<any> {
    return this._http.post<any>(this.LogIn_URL, obj).pipe(
      tap(res => {
        if (res.success && res.token) {
          this.token = res.token;
          localStorage.setItem('jwt', this.token); // optional persistence
        }
      })
    );
  }

  // Helper: check if logged in
  isAuthenticated(): boolean {
    return this.token != null || localStorage.getItem('jwt') != null;
  }

  // Helper: get auth headers for protected requests
  getAuthHeaders(): HttpHeaders {
    const t = this.token || localStorage.getItem('jwt');
    return new HttpHeaders({
      'Authorization': `Bearer<${t}>`
    });
  }

  // Example: get protected orders
  getOrders(): Observable<any> {
    return this._http.get(`${this.LogIn_URL}/orders`, {
      headers: this.getAuthHeaders()
    });
  }






}
