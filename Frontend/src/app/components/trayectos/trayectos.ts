import { Component, computed, signal } from '@angular/core';

type TipoTrayecto = 'RECURRENTE' | 'EVENTO';
type ModalidadTrayecto = 'SOLO_IDA' | 'SOLO_VUELTA' | 'IDA_Y_VUELTA';
type EstadoAdministrativoTrayecto = 'ACTIVO' | 'CANCELADO';
type FiltroTrayecto = 'DISPONIBLES' | TipoTrayecto;

interface Trayecto {
  idTrayecto: number;
  conductorIdCursoTajamar: number;
  conductorNombre: string;
  conductorCurso: string;
  tipoTrayecto: TipoTrayecto;
  modalidad: ModalidadTrayecto;
  origen: string;
  destino: string;
  fechaHoraSalida: string;
  fechaHoraRegreso?: string;
  diasRecurrencia: number[]; // 1=Lun .. 7=Dom
  tituloEvento?: string;
  plazasTotales: number;
  plazasOcupadas: number;
  divideGastos: boolean;
  descripcionReglas?: string;
  estadoAdministrativo: EstadoAdministrativoTrayecto;
}

const NOMBRES_DIA: Record<number, string> = {
  1: 'Lun',
  2: 'Mar',
  3: 'Mié',
  4: 'Jue',
  5: 'Vie',
  6: 'Sáb',
  7: 'Dom',
};

@Component({
  selector: 'app-trayectos',
  styleUrl: './trayectos.css',
  templateUrl: './trayectos.html',
})
export class Trayectos {
  readonly mostrarModalCrearTrayecto = signal(false);
  readonly filtroActivo = signal<FiltroTrayecto>('DISPONIBLES');

  readonly trayectos = signal<Trayecto[]>([
    {
      idTrayecto: 1,
      conductorIdCursoTajamar: 1042,
      conductorNombre: 'Ana López',
      conductorCurso: '2º DAM',
      tipoTrayecto: 'RECURRENTE',
      modalidad: 'IDA_Y_VUELTA',
      origen: 'Fuenlabrada Central',
      destino: 'Tajamar (C/ Pío Felipe, 12)',
      fechaHoraSalida: '08:00',
      fechaHoraRegreso: '14:30',
      diasRecurrencia: [1, 2, 3, 4, 5],
      plazasTotales: 3,
      plazasOcupadas: 1,
      divideGastos: true,
      descripcionReglas: 'Puntualidad a la salida. Compartimos gastos de gasolina.',
      estadoAdministrativo: 'ACTIVO',
    },
    {
      idTrayecto: 2,
      conductorIdCursoTajamar: 1045,
      conductorNombre: 'Carlos Ruiz',
      conductorCurso: 'FP Informática',
      tipoTrayecto: 'EVENTO',
      modalidad: 'SOLO_IDA',
      origen: 'Atocha Renfe',
      destino: 'Tajamar - Lab 2',
      fechaHoraSalida: '18 dic 2026 · 08:30',
      diasRecurrencia: [],
      tituloEvento: 'Hackathon CampusFlow',
      plazasTotales: 4,
      plazasOcupadas: 2,
      divideGastos: false,
      descripcionReglas: 'Llegamos antes del inicio del hackathon.',
      estadoAdministrativo: 'ACTIVO',
    },
    {
      idTrayecto: 3,
      conductorIdCursoTajamar: 1051,
      conductorNombre: 'Marta Díaz',
      conductorCurso: '2º DAM',
      tipoTrayecto: 'RECURRENTE',
      modalidad: 'SOLO_IDA',
      origen: 'Conde de Casal',
      destino: 'Tajamar (C/ Pío Felipe, 12)',
      fechaHoraSalida: '08:15',
      diasRecurrencia: [1, 3, 5],
      plazasTotales: 3,
      plazasOcupadas: 3, // Sin plazas libres -> no aparece en "Disponibles"
      divideGastos: true,
      estadoAdministrativo: 'ACTIVO',
    },
  ]);

  readonly trayectoSeleccionado = signal<Trayecto | null>(this.trayectos()[0] ?? null);

  /** Trayectos activos y con plazas libres */
  readonly trayectosDisponibles = computed(() =>
    this.trayectos().filter(
      (t) => t.estadoAdministrativo === 'ACTIVO' && t.plazasTotales - t.plazasOcupadas > 0
    )
  );

  readonly disponiblesCount = computed(() => this.trayectosDisponibles().length);

  readonly recurrentesCount = computed(
    () =>
      this.trayectos().filter(
        (t) => t.estadoAdministrativo === 'ACTIVO' && t.tipoTrayecto === 'RECURRENTE'
      ).length
  );

  readonly eventoCount = computed(
    () =>
      this.trayectos().filter(
        (t) => t.estadoAdministrativo === 'ACTIVO' && t.tipoTrayecto === 'EVENTO'
      ).length
  );

  readonly trayectosFiltrados = computed<Trayecto[]>(() => {
    const filtro = this.filtroActivo();
    if (filtro === 'DISPONIBLES') {
      return this.trayectosDisponibles();
    }
    return this.trayectos().filter(
      (t) => t.estadoAdministrativo === 'ACTIVO' && t.tipoTrayecto === filtro
    );
  });

  seleccionarFiltro(filtro: FiltroTrayecto): void {
    this.filtroActivo.set(filtro);
  }

  seleccionarTrayecto(trayecto: Trayecto): void {
    this.trayectoSeleccionado.set(trayecto);
  }

  plazasDisponibles(trayecto: Trayecto): number {
    return Math.max(0, trayecto.plazasTotales - trayecto.plazasOcupadas);
  }

  etiquetaModalidad(modalidad: ModalidadTrayecto): string {
    switch (modalidad) {
      case 'SOLO_IDA':
        return 'Solo ida';
      case 'SOLO_VUELTA':
        return 'Solo vuelta';
      case 'IDA_Y_VUELTA':
        return 'Ida y vuelta';
    }
  }

  formatearDias(dias: number[]): string {
    return dias.map((d) => NOMBRES_DIA[d] ?? '').filter(Boolean).join(', ');
  }

  unirseATrayecto(trayecto: Trayecto): void {
    if (this.plazasDisponibles(trayecto) <= 0 || trayecto.estadoAdministrativo !== 'ACTIVO') {
      return;
    }

    this.trayectos.update((lista) =>
      lista.map((item) =>
        item.idTrayecto === trayecto.idTrayecto
          ? { ...item, plazasOcupadas: item.plazasOcupadas + 1 }
          : item
      )
    );

    const actualizado = this.trayectos().find((t) => t.idTrayecto === trayecto.idTrayecto) ?? null;
    this.trayectoSeleccionado.set(actualizado);
  }

  abrirModalCrearTrayecto(): void {
    this.mostrarModalCrearTrayecto.set(true);
  }

  cerrarModalCrearTrayecto(): void {
    this.mostrarModalCrearTrayecto.set(false);
  }
}