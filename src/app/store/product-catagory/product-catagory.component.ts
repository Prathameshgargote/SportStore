import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { ProductService } from 'src/app/service/product.service';

@Component({
  selector: 'app-product-catagory',
  templateUrl: './product-catagory.component.html',
  styleUrls: ['./product-catagory.component.scss']
})
export class ProductCatagoryComponent implements OnInit {
  @Input() category: any
  @Output() selectcategory = new EventEmitter<any>()
  constructor(
    private _producService: ProductService
  ) { }

  ngOnInit(): void {

  }


  onselect(category: any) {
    this.selectcategory.emit(category)
  }
}
