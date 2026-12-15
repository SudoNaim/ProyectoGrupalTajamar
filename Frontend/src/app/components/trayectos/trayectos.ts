import { Component } from '@angular/core';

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
  imports: [],
  selector: 'app-trayectos',
  styleUrl: './trayectos.css',
  templateUrl: './trayectos.html',
})
export class Trayectos {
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

  readonly trayectoSeleccionado: Trayecto = this.trayectos[0];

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
}
