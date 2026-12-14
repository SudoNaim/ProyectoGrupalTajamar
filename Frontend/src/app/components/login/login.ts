import { Component, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  private readonly fb = inject(FormBuilder);
  private readonly router = inject(Router);

  protected readonly cargando = signal(false);
  protected readonly verPassword = signal(false);
  protected readonly error = signal('');
  protected readonly aviso = signal('');

  protected readonly form = this.fb.nonNullable.group({
    userName: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]],
    recordar: [false],
  });

  protected invalido(campo: 'userName' | 'password'): boolean {
    const control = this.form.controls[campo];
    return control.invalid && (control.touched || control.dirty);
  }

  protected olvidada(): void {
    this.error.set('');
    this.aviso.set('Contacta con soporte o restablece tu clave desde el portal de Tajamar.');
  }

  protected entrar(): void {
    this.error.set('');
    this.aviso.set('');

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.error.set('Revisa tu correo institucional y tu contraseña.');
      return;
    }

    this.cargando.set(true);

    // Aquí va la llamada al FastAPI
    const { userName, recordar } = this.form.getRawValue();
    if (recordar) {
      localStorage.setItem('campusflow_user', userName);
    }

    this.cargando.set(false);
    this.aviso.set(`Formulario validado para ${userName}.`);
  }
}