
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode'; // Importação correta

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  constructor( private router: Router) { }

  logout(): void {
    localStorage.removeItem('auth-token');
    this.router.navigate(['/login']);
  }

  isLoggedIn(): boolean {
    const token = localStorage.getItem('auth_token');
    if (!token) {
      return false;
    }
    return this.isTokenValid(token);
  }

  private isTokenValid(token: string): boolean {
    try {
      const decoded: any = jwtDecode(token);
      // Verifica se o tempo de expiração (exp) é maior que o tempo atual (agora)
      return decoded.exp > Date.now() / 1000;
    } catch (error) {
      return false;
    }
  }

  getUserRole(): string {
    const token = localStorage.getItem('auth_token');
    if (!token) return "" ;

    try {
        const decoded: any = jwtDecode(token);
        const role =  decoded.role;

        return role
    } catch (error) {
        return "";
    }
  }

  hasRole(requiredRoles: string): boolean {
    const userRole = this.getUserRole();
    return userRole === requiredRoles;
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }
}
