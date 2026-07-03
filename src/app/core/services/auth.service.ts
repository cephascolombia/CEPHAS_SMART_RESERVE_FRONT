import { Injectable, inject, signal } from '@angular/core';
import { HttpService } from './http.service';
import { LoginRequest, LoginResponse } from '../domain/models/auth.model';
import { tap } from 'rxjs/operators';
import { Observable } from 'rxjs';
import { AppConstants } from '../../shared/constants/app.constants';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private httpService = inject(HttpService);
  
  // Use a signal to track auth state reactively
  private isAuthenticatedSignal = signal<boolean>(this.hasToken());

  get isAuthenticated() {
    return this.isAuthenticatedSignal.asReadonly();
  }

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.httpService.request<LoginResponse, LoginRequest>('POST', AppConstants.API.ENDPOINTS.AUTH.LOGIN, {
      body: credentials
    }).pipe(
      tap(response => {
        if (response.token) {
          this.setToken(response.token);
        }
      })
    );
  }

  logout(): void {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.removeItem('jwt_token');
    }
    this.isAuthenticatedSignal.set(false);
  }

  getToken(): string | null {
    if (typeof sessionStorage !== 'undefined') {
      return sessionStorage.getItem('jwt_token');
    }
    return null;
  }

  private setToken(token: string): void {
    if (typeof sessionStorage !== 'undefined') {
      sessionStorage.setItem('jwt_token', token);
    }
    this.isAuthenticatedSignal.set(true);
  }

  private hasToken(): boolean {
    if (typeof sessionStorage !== 'undefined') {
      return !!sessionStorage.getItem('jwt_token');
    }
    return false;
  }
}
