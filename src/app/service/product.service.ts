import { Injectable } from '@angular/core';
import { SourceDataService } from './source-data.service';
import { Iproduct } from '../model/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  products: any[] = []
  catagory: Array<string> = []
  constructor(
    private _dataSource: SourceDataService
  ) {
    _dataSource.GetProduct().subscribe(data => {

      this.products = data;
      this.catagory = data.map(p => p.category ?? "(None)")
        .filter((c, index, array) => array.indexOf(c) == index).sort();
    });
  }


  getProducts(category?: string): Iproduct[] {
    return this.products
      .filter(p => category == undefined || category == p.category);
  }
  getProduct(id: number): Iproduct | undefined {
    return this.products.find(p => p.id == id);
  }
  getCategories(): string[] {
    return this.catagory;
  }


}
