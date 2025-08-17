import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductCatagoryComponent } from './product-catagory/product-catagory.component';
import { ProductDashboradComponent } from './product-dashborad/product-dashborad.component';
import { ProductCardComponent } from './product-card/product-card.component';
import { StoreRoutingModule } from './store.routing.module';
import { MaterialModule } from '../material/material.module';



@NgModule({
  declarations: [
    ProductListComponent,
    ProductCatagoryComponent,
    ProductDashboradComponent,
    ProductCardComponent
  ],
  imports: [
    CommonModule,
    StoreRoutingModule,
    MaterialModule
  ]
})
export class StoreModule { }
