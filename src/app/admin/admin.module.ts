import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { OrderDashComponent } from './order-dash/order-dash.component';
import { AdminroutingModule } from './admin.router.module';



@NgModule({
  declarations: [OrderDashComponent],
  imports: [
    CommonModule,
    AdminroutingModule
  ]
})
export class AdminModule { }
