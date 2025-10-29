import { Component, OnInit, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { EmployeeService } from '../../core/services/employee.service';
import { AuthService } from '../../core/services/auth.service';
import { Router } from '@angular/router';

@Component({
  standalone: true,
  selector: 'app-dashboard',
  imports: [CommonModule, MatCardModule, MatTableModule, MatButtonModule],
  template: `
  <div class="wrap">
    <mat-card appearance="outlined" class="card">
      <div class="header">
        <h2>Dashboard</h2>
        <div class="spacer"></div>
        <button mat-button (click)="logout()">Cerrar sesión</button>
      </div>

      <ng-container *ngIf="isAdmin(); else empView">
        <h3>Empleados</h3>
        <table mat-table [dataSource]="data()">
          <ng-container matColumnDef="nombreCompleto">
            <th mat-header-cell *matHeaderCellDef> Nombre </th>
            <td mat-cell *matCellDef="let row"> {{ row.nombreCompleto }} </td>
          </ng-container>
          <ng-container matColumnDef="correo">
            <th mat-header-cell *matHeaderCellDef> Correo </th>
            <td mat-cell *matCellDef="let row"> {{ row.correo }} </td>
          </ng-container>
          <tr mat-header-row *matHeaderRowDef="cols"></tr>
          <tr mat-row *matRowDef="let row; columns: cols;"></tr>
        </table>
      </ng-container>

      <ng-template #empView>
        <h3>Mi información</h3>
        <p><strong>Nombre:</strong> {{ me()?.nombreCompleto }}</p>
        <p><strong>Correo:</strong> {{ me()?.correo }}</p>
      </ng-template>
    </mat-card>
  </div>
  `,
  styles: [`
    .wrap { min-height: 100dvh; display:flex; align-items:flex-start; justify-content:center; padding:2rem; }
    .card { width: 100%; max-width: 900px; padding: .5rem 1rem; }
    .header { display:flex; align-items:center; }
    .spacer { flex: 1; }
    table { width: 100%; margin-top: .5rem; }
  `]
})
export class DashboardComponent implements OnInit {
  private emp = inject(EmployeeService);
  private auth = inject(AuthService);
  private router = inject(Router);

  data = signal<{nombreCompleto:string, correo:string}[]>([]);
  me = signal<{nombreCompleto:string, correo:string} | null>(null);
  cols = ['nombreCompleto', 'correo'];

  isAdmin = computed(() => this.auth.isAdmin);

  ngOnInit(): void {
    if (this.isAdmin()) this.emp.all().subscribe(rows => this.data.set(rows));
    else this.emp.me().subscribe(info => this.me.set(info));
  }
  logout() { this.auth.logout(); this.router.navigate(['/login']); }
}
