import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';

@Component({
  standalone: true,
  selector: 'app-login',
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  template: `
  <div class="wrap">
    <mat-card appearance="outlined" class="card">
      <h2>Iniciar sesión</h2>
      <form [formGroup]="form" (ngSubmit)="onSubmit()">
        <mat-form-field class="full" appearance="outline">
          <mat-label>Correo</mat-label>
          <input matInput formControlName="correo" type="email" required />
        </mat-form-field>

        <mat-form-field class="full" appearance="outline">
  <mat-label>Contraseña</mat-label>
  <input matInput formControlName="contrasena" type="password" required />
</mat-form-field>


        <button mat-raised-button color="primary" class="full" [disabled]="form.invalid || loading">
          {{ loading ? 'Ingresando...' : 'Ingresar' }}
        </button>
        <p class="error" *ngIf="error">{{ error }}</p>
      </form>
    </mat-card>
  </div>
  `,
  styles: [`
    .wrap { min-height: 100dvh; display:flex; align-items:center; justify-content:center; padding:2rem; }
    .card { width: 100%; max-width: 420px; }
    .full { width: 100%; }
    .error { color: #b00020; margin-top: .75rem; }
  `]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);
  loading = false; error = '';

  form = this.fb.group({
    correo: ['', [Validators.required, Validators.email]],
    contrasena: ['', [Validators.required]]
  });

  onSubmit() {
    if (this.form.invalid) return;
    this.loading = true; this.error = '';
    const { correo, contrasena } = this.form.value as any;
    this.auth.login(correo, contrasena).subscribe({
      next: (resp) => { this.auth.token = resp.token; this.router.navigateByUrl('/'); },
      error: () => { this.error = 'Credenciales inválidas'; this.loading = false; }
    });
  }
}
