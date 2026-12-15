import { Component, signal } from '@angular/core';
import { CrearEvento } from '../crear-evento/crear-evento';

type TipoEvento = 'CONFERENCIA' | 'HACKATHON';
type FiltroEvento = 'TODOS' | TipoEvento;

interface Asistente {
  idCursoTajamar: number;
  nombre: string;
}

interface GrupoHackathon {
  idGrupo: number;
  nombre: string;
  miembros: Asistente[];
  maxMiembros: number;
}

interface Evento {
  idEvento: number;
  titulo: string;
  tipo: TipoEvento;
  etiqueta: string;
  fecha: string;
  hora: string;
  ubicacion: string;
  descripcion: string;
  asistentes: Asistente[];
  grupos: GrupoHackathon[];
}

interface DiaCalendario {
  numero: number;
  fueraDeMes: boolean;
  esHoy: boolean;
  eventos: { idEvento: number; tipo: TipoEvento; titulo: string }[];
}

@Component({
  imports: [CrearEvento],
  selector: 'app-eventos',
  styleUrl: './eventos.css',
  templateUrl: './eventos.html',
})
export class Eventos {
  readonly mostrarModalCrearEvento = signal(false);
  readonly filtroActivo: FiltroEvento = 'TODOS';
  readonly diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  readonly eventos: Evento[] = [
    {
      idEvento: 1,
      titulo: 'Charla IA aplicada al desarrollo',
      tipo: 'CONFERENCIA',
      etiqueta: '2º DAM',
      fecha: '15 dic 2026',
      hora: '17:00 - 18:30',
      ubicacion: 'Aula Magna',
      descripcion: 'Conferencia abierta para conocer casos reales de IA en proyectos de software.',
      asistentes: [
        { idCursoTajamar: 1042, nombre: 'Ana López' },
        { idCursoTajamar: 1045, nombre: 'Carlos Ruiz' },
        { idCursoTajamar: 1051, nombre: 'Marta Díaz' },
      ],
      grupos: [],
    },
    {
      idEvento: 2,
      titulo: 'Hackathon CampusFlow',
      tipo: 'HACKATHON',
      etiqueta: 'FP Informática',
      fecha: '18 dic 2026',
      hora: '09:00 - 20:00',
      ubicacion: 'Lab 2',
      descripcion: 'Crea una solución en equipo. Grupos de máximo 4 personas (unión directa).',
      asistentes: [],
      grupos: [
        {
          idGrupo: 1,
          nombre: 'Equipo Alpha',
          maxMiembros: 4,
          miembros: [
            { idCursoTajamar: 1042, nombre: 'Ana López' },
            { idCursoTajamar: 1045, nombre: 'Carlos Ruiz' },
          ],
        },
        {
          idGrupo: 2,
          nombre: 'Equipo Beta',
          maxMiembros: 4,
          miembros: [
            { idCursoTajamar: 1060, nombre: 'Lucía Pérez' },
            { idCursoTajamar: 1061, nombre: 'Javier Soto' },
            { idCursoTajamar: 1062, nombre: 'Noa Martín' },
            { idCursoTajamar: 1063, nombre: 'Diego Vega' },
          ],
        },
      ],
    },
  ];

  readonly eventoSeleccionado: Evento = this.eventos[0];

  readonly calendario: DiaCalendario[] = [
    { numero: 30, fueraDeMes: true, esHoy: false, eventos: [] },
    { numero: 1, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 2, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 3, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 4, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 5, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 6, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 7, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 8, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 9, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 10, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 11, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 12, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 13, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 14, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 15, fueraDeMes: false, esHoy: true, eventos: [{ idEvento: 1, tipo: 'CONFERENCIA', titulo: 'Charla IA' }] },
    { numero: 16, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 17, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 18, fueraDeMes: false, esHoy: false, eventos: [{ idEvento: 2, tipo: 'HACKATHON', titulo: 'Hackathon' }] },
    { numero: 19, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 20, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 21, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 22, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 23, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 24, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 25, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 26, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 27, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 28, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 29, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 30, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 31, fueraDeMes: false, esHoy: false, eventos: [] },
    { numero: 1, fueraDeMes: true, esHoy: false, eventos: [] },
    { numero: 2, fueraDeMes: true, esHoy: false, eventos: [] },
    { numero: 3, fueraDeMes: true, esHoy: false, eventos: [] },
  ];

  get conferenciasCount(): number {
    return this.eventos.filter((e) => e.tipo === 'CONFERENCIA').length;
  }

  get hackathonsCount(): number {
    return this.eventos.filter((e) => e.tipo === 'HACKATHON').length;
  }

  plazasLibres(grupo: GrupoHackathon): number {
    return grupo.maxMiembros - grupo.miembros.length;
  }

  abrirModalCrearEvento(): void {
    this.mostrarModalCrearEvento.set(true);
  }

  cerrarModalCrearEvento(): void {
    this.mostrarModalCrearEvento.set(false);
  }

  onEventoCreado(): void {
    // Aquí refrescarías la lista/calendario cuando conectes el backend o mock
    this.cerrarModalCrearEvento();
  }
}
