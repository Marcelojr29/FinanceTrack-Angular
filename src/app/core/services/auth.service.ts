import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';

export interface User {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private currentUserSubject = new BehaviorSubject<User | null>(this.getUserFromStorage());
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {}

  get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  get isAuthenticated(): boolean {
    return !!this.currentUserValue;
  }

  login(credentials: LoginCredentials): Observable<boolean> {
    // NOTE: Isso aqui é só um mock pra facilitar os testes do portfolio
    // Quando for pra produção de verdade, vou trocar pelo loginWithApi()
    // que vai conectar com backend real. Por enquanto aceita qualquer email/senha
    // só pra não ter que ficar configurando auth server durante o desenvolvimento.
    
    // TODO quando for hospedar de verdade:
    // - Configurar HTTPS (óbvio, né)
    // - Backend com bcrypt nas senhas
    // - JWT com expiração curta + refresh token
    // - Rate limiting pra evitar brute force
    // - Trocar localStorage por HttpOnly cookies (mais seguro contra XSS)
    
    if (credentials.email && credentials.password) {
      // Pelo menos valido se o email tem cara de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(credentials.email)) {
        return of(false);
      }
      
      const mockUser: User = {
        id: '1',
        email: credentials.email,
        name: credentials.email.split('@')[0],
        role: 'user'
      };
      
      const mockToken = 'mock-jwt-token-' + Date.now();
      
      // Por enquanto salvando no localStorage mesmo, eventualmente migrar pra cookies
      localStorage.setItem('currentUser', JSON.stringify(mockUser));
      localStorage.setItem('token', mockToken);
      
      this.currentUserSubject.next(mockUser);
      return of(true);
    }
    
    return of(false);
  }

  logout(): void {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('token');
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  private getUserFromStorage(): User | null {
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        // Se o JSON tá corrompido, melhor limpar e seguir em frente
        return null;
      }
    }
    return null;
  }

  // Preparei esse método aqui pra quando conectar com o backend de verdade
  // Só descomentar quando tiver a API pronta
  loginWithApi(credentials: LoginCredentials): Observable<boolean> {
    return this.http.post<AuthResponse>('/api/auth/login', credentials).pipe(
      tap(response => {
        localStorage.setItem('currentUser', JSON.stringify(response.user));
        localStorage.setItem('token', response.token);
        this.currentUserSubject.next(response.user);
      }),
      map(() => true),
      catchError(() => of(false))
    );
  }
}
