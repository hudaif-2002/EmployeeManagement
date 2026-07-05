import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { LoginRequest } from '../../shared/interfaces/login-request';
import { LoginResponse } from '../../shared/interfaces/login-response';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  private http = inject(HttpClient); 

  login(request: LoginRequest) {
  return  this.http.post<LoginResponse>(`${environment.apiUrl}/auth/Login`,request);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  logout() {
    localStorage.removeItem('token');
  }
  
  setToken(token: string) {
    localStorage.setItem('token', token);
  }
  
  isLoggedIn(): boolean {
    return !!this.getToken(); // Returns true if token exists, false otherwise
  }

}
