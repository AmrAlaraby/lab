import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { API_URLS } from '../../constants/api_urls';
import { tap, Observable, BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  tokenKey: string = 'token';
  constructor(private _http: HttpClient) {}

  private authStateSubject = new BehaviorSubject<boolean>(this.isAuthenticated());

  authState$ = this.authStateSubject.asObservable();

  login(username: string, password: string) {
    return this._http.post(API_URLS.login,{username,password},{headers: {'Content-Type': 'application/json'}})
    .pipe(
      tap(
        (res:any)=> this.setToken(res.token)
      )
    )
      // .pipe(
      //   tap((res: any) => {
      //     this.setToken(res.token);
      //   }),
      // );
  }

  logout() {
    this.removeToken();
  }

  isAuthenticated(): boolean {
    return this.getToken() ? true : false;
  }

  setToken(token: string) {
    localStorage.setItem(this.tokenKey, token);
    this.authStateSubject.next(this.isAuthenticated());
  }
  getToken(): string | null {
    return localStorage.getItem(this.tokenKey);
  }
  removeToken() {
    localStorage.removeItem(this.tokenKey);
    this.authStateSubject.next(this.isAuthenticated());
  }
}
