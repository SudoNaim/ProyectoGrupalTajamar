import { Component, inject, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export interface EtiquetaEvento {
  id_etiqueta: number;
  nombre: string;
}

@Component({
  selector: 'app-crear-evento',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './crear-evento.html',
  styleUrl: './crear-evento.css',
})
export class CrearEvento {
  private readonly fb = inject(FormBuilder);

  readonly cerrar = output<void>();
  readonly creado = output<void>();

  readonly etiquetas: EtiquetaEvento[] = [
    { id_etiqueta: 1, nombre: 'General' },
    { id_etiqueta: 2, nombre: '1º DAM' },
    { id_etiqueta: 3, nombre: '2º DAM' },
    { id_etiqueta: 4, nombre: 'ASIR' },
  ];

  enviando = false;
  errorMensaje: string | null = null;

  readonly eventoForm = this.fb.nonNullable.group({
    titulo: ['', [Validators.required, Validators.maxLength(150)]],
    tipo_evento: ['CONFERENCIA' as 'CONFERENCIA' | 'HACKATHON', Validators.required],
    id_etiqueta: [null as number | null, Validators.required],
    fecha_inicio: ['', Validators.required],
    fecha_fin: ['', Validators.required],
    ubicacion: [''],
    descripcion: [''],
  });

  isInvalid(campo: keyof typeof this.eventoForm.controls): boolean {
    const control = this.eventoForm.controls[campo];
    return control.invalid && (control.dirty || control.touched);
  }

  hasInvalidDateRange(): boolean {
    const { fecha_inicio, fecha_fin } = this.eventoForm.getRawValue();
    if (!fecha_inicio || !fecha_fin) {
      return false;
    }
    return new Date(fecha_fin).getTime() <= new Date(fecha_inicio).getTime();
  }

  onCancelar(): void {
    this.errorMensaje = null;
    this.cerrar.emit();
  }

  onSubmit(): void {
    this.errorMensaje = null;

    if (this.eventoForm.invalid || this.hasInvalidDateRange()) {
      this.eventoForm.markAllAsTouched();
      return;
    }

    this.enviando = true;

    // Aquí irá el POST /api/v1/eventos cuando conectes el backend
    const payload = this.eventoForm.getRawValue();
    console.log('Evento listo para enviar:', payload);

    this.enviando = false;
    this.creado.emit();
  }
}