import { Component, OnInit } from '@angular/core';
import { Iproduct } from 'src/app/model/product';
import { ProductService } from 'src/app/service/product.service';
import { SourceDataService } from 'src/app/service/source-data.service';

@Component({
  selector: 'app-product-dashborad',
  templateUrl: './product-dashborad.component.html',
  styleUrls: ['./product-dashborad.component.scss']
})
export class ProductDashboradComponent implements OnInit {
  productsArr: any[] = []

  catagoryproduct: any[] = []
  catagory: Array<string> = []
  selectedCategory: string | undefined;
  productsPerPage = 4;
  selectedPage = 1;

  selectcategory: any = ''
  constructor(
    private _productservice: ProductService,
    private _sourceData: SourceDataService
  ) {

  }

  ngOnInit(): void {
    this.fetchAllproduct()
  }
  fetchAllproduct() {
    this._sourceData.GetProduct().subscribe(data => {
      console.log(data);

      this.productsArr = data;
      this.catagory = data.map(p => p.category ?? "(None)")
        .filter((c, index, array) => array.indexOf(c) == index).sort();
      this.catagory.push('All')
    });
  }


  // getProducts(category?: string): Iproduct[] {
  //   return this.products
  //     .filter(p => category == undefined || category == p.category);
  // }
  // getProduct(id: number): Iproduct | undefined {
  //   return this.products.find(p => p.id == id);
  // }
  // getCategories(): string[] {
  //   return this.catagory;

  // }
  // onselctcategory(cat: string) {
  //   this.selectcategory = cat;
  //   if (!cat) {
  //     this.catagoryproduct = this.products;  // reset to all products
  //   } else {
  //     this.catagoryproduct = this.getProducts(cat);
  //   }
  // }


  get products(): Iproduct[] {
    let pageIndex = (this.selectedPage - 1) * this.productsPerPage
    return this._productservice.getProducts(this.selectedCategory)
      .slice(pageIndex, pageIndex + this.productsPerPage);
  }
  get categories(): string[] {
    return this._productservice.getCategories();
  }
  changeCategory(newCategory?: string) {
    this.selectedCategory = newCategory;
  }
  changePage(newPage: number) {
    this.selectedPage = newPage;
  }
  changePageSize(newSize: number) {
    this.productsPerPage = Number(newSize);
    this.changePage(1);
  }
  get pageNumbers(): number[] {
    return Array(Math.ceil(this._productservice
      .getProducts(this.selectedCategory).length / this.productsPerPage))
      .fill(0).map((x, i) => i + 1);
  }
}
