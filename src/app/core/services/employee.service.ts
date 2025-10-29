import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class EmployeeService {
  private api = environment.api;
  constructor(private http: HttpClient) {}
  all() { return this.http.get<{nombreCompleto:string, correo:string}[]>(`${this.api}/employees`); }
  me()  { return this.http.get<{nombreCompleto:string, correo:string}>(`${this.api}/employees/me`); }
}
