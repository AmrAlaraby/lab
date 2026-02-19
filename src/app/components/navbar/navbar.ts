import { Component, OnInit } from '@angular/core';
import { RouterLink, RouterLinkActive } from "@angular/router";
import { Clock } from "../clock/clock";
import { Auth } from '../../services/auth/auth';
import { AsyncPipe } from '@angular/common';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, RouterLinkActive, Clock,AsyncPipe],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar{

  isShown: boolean = false;

isLoggedIn$: Observable<boolean>;
  constructor(private _authService: Auth) {

  
    this.isLoggedIn$ = this._authService.authState$;
  }


  toggleShow() {
    this.isShown = !this.isShown;
    // console.log(this.isShown);
  }
  logOut(){
 this._authService.logout();
} 
}

