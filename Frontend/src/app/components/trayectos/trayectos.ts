import { Component, signal } from '@angular/core';
import { CrearTrayecto, TrayectoFormPayload } from '../crear-trayecto/crear-trayecto'; // ajusta la ruta si hace falta

type TipoTrayecto = 'RECURRENTE' | 'EVENTO';
type Modalidad = 'SOLO_IDA' | 'SOLO_VUELTA' | 'IDA_Y_VUELTA';

interface Trayecto {
  idTrayecto: number;
  conductor: string;
  origen: string;
  destino: string;
  fecha: string;
  horaSalida: string;
  tipo: TipoTrayecto;
  modalidad: Modalidad;
  plazasTotales: number;
  plazasOcupadas: number;
  divideGastos: boolean;
  descripcion: string;
}

@Component({
  imports: [CrearTrayecto],
  selector: 'app-trayectos',
  styleUrl: './trayectos.css',
  templateUrl: './trayectos.html',
})
export class Trayectos {
  readonly mostrarModalCrearTrayecto = signal(false);

  readonly trayectos: Trayecto[] = [
    {
      idTrayecto: 1,
      conductor: 'Laura Martín (ID 1020)',
      origen: 'Alcorcón Central',
      destino: 'Campus Tajamar',
      fecha: 'Lun-Vie',
      horaSalida: '07:30',
      tipo: 'RECURRENTE',
      modalidad: 'IDA_Y_VUELTA',
      plazasTotales: 4,
      plazasOcupadas: 2,
      divideGastos: true,
      descripcion: 'Salida puntual. Se comparte gasolina (aprox. 2€/día).',
    },
    {
      idTrayecto: 2,
      conductor: 'Pedro Sánchez (ID 1033)',
      origen: 'Getafe',
      destino: 'Campus Tajamar',
      fecha: '18 dic 2026',
      horaSalida: '08:15',
      tipo: 'EVENTO',
      modalidad: 'SOLO_IDA',
      plazasTotales: 3,
      plazasOcupadas: 1,
      divideGastos: false,
      descripcion: 'Trayecto puntual para el Hackathon CampusFlow.',
    },
  ];

  trayectoSeleccionado: Trayecto = this.trayectos[0];

  plazasDisponibles(t: Trayecto): number {
    return t.plazasTotales - t.plazasOcupadas;
  }

  etiquetaModalidad(m: Modalidad): string {
    const map: Record<Modalidad, string> = {
      SOLO_IDA: 'Solo ida',
      SOLO_VUELTA: 'Solo vuelta',
      IDA_Y_VUELTA: 'Ida y vuelta',
    };
    return map[m];
  }

  abrirModalCrearTrayecto(): void {
    this.mostrarModalCrearTrayecto.set(true);
  }

  cerrarModalCrearTrayecto(): void {
    this.mostrarModalCrearTrayecto.set(false);
  }

  onTrayectoCreado(payload: TrayectoFormPayload): void {
    const fechaFormateada =
      payload.tipo_trayecto === 'RECURRENTE'
        ? this.formatearDias(payload.dias_recurrencia)
        : payload.fecha_hora_salida.slice(0, 10);

    const horaSalida = payload.fecha_hora_salida.slice(11, 16) || '08:00';

    const nuevoTrayecto: Trayecto = {
      idTrayecto: Date.now(),
      conductor: 'Tú (sesión activa)',
      origen: payload.origen.direccion_texto,
      destino: payload.destino.direccion_texto,
      fecha: fechaFormateada,
      horaSalida,
      tipo: payload.tipo_trayecto,
      modalidad: payload.modalidad,
      plazasTotales: payload.plazas_totales,
      plazasOcupadas: 0,
      divideGastos: payload.divide_gastos,
      descripcion: payload.descripcion_reglas ?? 'Sin reglas adicionales.',
    };

    this.trayectos.unshift(nuevoTrayecto);
    this.trayectoSeleccionado = nuevoTrayecto;
    this.cerrarModalCrearTrayecto();
  }

  private formatearDias(dias: number[]): string {
    const nombres: Record<number, string> = {
      1: 'Lun',
      2: 'Mar',
      3: 'Mié',
      4: 'Jue',
      5: 'Vie',
      6: 'Sáb',
      7: 'Dom',
    };
    return dias.map((d) => nombres[d]).filter(Boolean).join(', ') || 'Recurrente';
  }
}