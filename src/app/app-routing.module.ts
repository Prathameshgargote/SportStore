import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { StoreRoutingModule } from './store/store.routing.module';
import { AuthComponent } from './componts/auth/auth.component';
import { AuthGuard } from './gaurds/auth.guard';

const routes: Routes = [
  {
    path: ' ',
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login',
    component: AuthComponent
  },
  {
    path: 'admin',
    loadChildren: () => import('./admin/admin.module').then(m => m.AdminModule),
    canActivate:[AuthGuard]
  },
  {
    path: 'store',
    loadChildren: () => import('./store/store.module').then(m => m.StoreModule)
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule, StoreRoutingModule]
})
export class AppRoutingModule { }
