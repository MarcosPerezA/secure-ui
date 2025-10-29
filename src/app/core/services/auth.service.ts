import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';
type LoginResp = { token: string };

@Injectable({ providedIn: 'root' })
export class AuthService {
  private key = 'jwt';
  private api = environment.api;
  constructor(private http: HttpClient) {}
  login(correo: string, contrasena: string) {
    return this.http.post<LoginResp>(`${this.api}/auth/login`, { correo, contrasena });
  }
  set token(value: string | null) {
    if (!value) localStorage.removeItem(this.key); else localStorage.setItem(this.key, value);
  }
  get token(): string | null { return localStorage.getItem(this.key); }
  logout() { this.token = null; }
  private get payload(): any {
    const t = this.token; if (!t) return null;
    try { return JSON.parse(atob(t.split('.')[1])); } catch { return null; }
  }
  get roles(): string[] {
    const r = this.payload?.['http://schemas.microsoft.com/ws/2008/06/identity/claims/role'];
    return Array.isArray(r) ? r : r ? [r] : [];
  }
  get isAdmin(): boolean { return this.roles.includes('Admin'); }
  get isAuthenticated(): boolean { return !!this.token; }
}
