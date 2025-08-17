import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductDashboradComponent } from './product-dashborad/product-dashborad.component';

const routes: Routes = [
  {
    path:'',
    component:ProductDashboradComponent
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule,]
})
export class StoreRoutingModule { }
