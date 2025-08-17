import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { flatMap, Observable } from 'rxjs';
import { SourceDataService } from '../service/source-data.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private _route:Router,
    private _sourcedata:SourceDataService
  ){

  }
  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    let token=localStorage.getItem('jwt')

    if(this._sourcedata.isAuthenticated()){
      return true
    }else{
      return false
    }





  }
  
}
