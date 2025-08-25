import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { delay, of, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private http: HttpClient) {}

  login(credentials: { email: string, password: string }) {
    const mockUser = {
      username: 'admin',
      password: 'admin',
      token: 'fake-jwt-token'
    };

    if (credentials.email === mockUser.username && credentials.password === mockUser.password) {
      return of({ token: mockUser.token }).pipe(delay(1000)); // Simulate network delay
    } else {
      return throwError(() => new Error('Invalid username or password')).pipe(delay(1000));
    }
  }
}
