import { Component, inject, input, output } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

export interface EventoOpcion {
  id_evento: number;
  titulo: string;
}

export interface TrayectoFormPayload {
  tipo_trayecto: 'RECURRENTE' | 'EVENTO';
  id_evento: number | null;
  modalidad: 'SOLO_IDA' | 'SOLO_VUELTA' | 'IDA_Y_VUELTA';
  origen: { direccion_texto: string; latitud: number; longitud: number };
  destino: { direccion_texto: string; latitud: number; longitud: number };
  fecha_hora_salida: string;
  fecha_hora_regreso: string | null;
  dias_recurrencia: number[];
  plazas_totales: number;
  divide_gastos: boolean;
  descripcion_reglas: string | null;
}

@Component({
  selector: 'app-crear-trayecto',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './crear-trayecto.html',
  styleUrl: './crear-trayecto.css',
})
export class CrearTrayecto {
  private readonly fb = inject(FormBuilder);

  readonly eventosDisponibles = input<EventoOpcion[]>([
    { id_evento: 1, titulo: 'Charla IA aplicada al desarrollo' },
    { id_evento: 2, titulo: 'Hackathon CampusFlow' },
  ]);

  readonly cerrar = output<void>();
  readonly creado = output<TrayectoFormPayload>();

  readonly diasSemana = [
    { valor: 1, etiqueta: 'L' },
    { valor: 2, etiqueta: 'M' },
    { valor: 3, etiqueta: 'X' },
    { valor: 4, etiqueta: 'J' },
    { valor: 5, etiqueta: 'V' },
    { valor: 6, etiqueta: 'S' },
    { valor: 7, etiqueta: 'D' },
  ];

  enviando = false;
  errorMensaje: string | null = null;
  private intentoEnvio = false;

  readonly trayectoForm = this.fb.nonNullable.group({
    tipo_trayecto: ['RECURRENTE' as 'RECURRENTE' | 'EVENTO', Validators.required],
    id_evento: [null as number | null],
    modalidad: ['IDA_Y_VUELTA' as 'SOLO_IDA' | 'SOLO_VUELTA' | 'IDA_Y_VUELTA', Validators.required],
    origen_texto: ['', [Validators.required, Validators.maxLength(200)]],
    destino_texto: ['', [Validators.required, Validators.maxLength(200)]],
    fecha_hora_salida: ['', Validators.required],
    fecha_hora_regreso: [''],
    dias_recurrencia: [[] as number[]],
    plazas_totales: [3, [Validators.required, Validators.min(1), Validators.max(8)]],
    divide_gastos: [false],
    descripcion_reglas: [''],
  });

  requiereRegreso(): boolean {
    return this.trayectoForm.controls.modalidad.value === 'IDA_Y_VUELTA';
  }

  esDiaSeleccionado(dia: number): boolean {
    return this.trayectoForm.controls.dias_recurrencia.value.includes(dia);
  }

  toggleDia(dia: number): void {
    const control = this.trayectoForm.controls.dias_recurrencia;
    const actual = control.value;
    const siguiente = actual.includes(dia)
      ? actual.filter((d) => d !== dia)
      : [...actual, dia].sort((a, b) => a - b);
    control.setValue(siguiente);
    control.markAsDirty();
  }

  mostrarErrorDias(): boolean {
    if (!this.intentoEnvio || this.trayectoForm.controls.tipo_trayecto.value !== 'RECURRENTE') {
      return false;
    }
    return this.trayectoForm.controls.dias_recurrencia.value.length === 0;
  }

  isInvalid(campo: keyof typeof this.trayectoForm.controls): boolean {
    const control = this.trayectoForm.controls[campo];
    return control.invalid && (control.dirty || control.touched || this.intentoEnvio);
  }

  onCancelar(): void {
    this.errorMensaje = null;
    this.cerrar.emit();
  }

  onSubmit(): void {
    this.intentoEnvio = true;
    this.errorMensaje = null;

    const raw = this.trayectoForm.getRawValue();
    const faltaEvento = raw.tipo_trayecto === 'EVENTO' && !raw.id_evento;
    const faltaDias = raw.tipo_trayecto === 'RECURRENTE' && raw.dias_recurrencia.length === 0;
    const faltaRegreso = raw.modalidad === 'IDA_Y_VUELTA' && !raw.fecha_hora_regreso;

    if (faltaEvento) {
      this.trayectoForm.controls.id_evento.setErrors({ required: true });
    } else {
      this.trayectoForm.controls.id_evento.setErrors(null);
    }

    if (faltaRegreso) {
      this.trayectoForm.controls.fecha_hora_regreso.setErrors({ required: true });
    } else {
      this.trayectoForm.controls.fecha_hora_regreso.setErrors(null);
    }

    if (this.trayectoForm.invalid || faltaEvento || faltaDias || faltaRegreso) {
      this.trayectoForm.markAllAsTouched();
      return;
    }

    this.enviando = true;

    const payload: TrayectoFormPayload = {
      tipo_trayecto: raw.tipo_trayecto,
      id_evento: raw.tipo_trayecto === 'EVENTO' ? raw.id_evento : null,
      modalidad: raw.modalidad,
      // Coordenadas placeholder hasta conectar Leaflet / Nominatim en el componente
      origen: { direccion_texto: raw.origen_texto.trim(), latitud: 40.402, longitud: -3.662 },
      destino: { direccion_texto: raw.destino_texto.trim(), latitud: 40.402, longitud: -3.662 },
      fecha_hora_salida: raw.fecha_hora_salida,
      fecha_hora_regreso: raw.modalidad === 'IDA_Y_VUELTA' ? raw.fecha_hora_regreso : null,
      dias_recurrencia: raw.tipo_trayecto === 'RECURRENTE' ? raw.dias_recurrencia : [],
      plazas_totales: Number(raw.plazas_totales),
      divide_gastos: raw.divide_gastos,
      descripcion_reglas: raw.descripcion_reglas.trim() || null,
    };

    this.enviando = false;
    this.creado.emit(payload);
  }
}