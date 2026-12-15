import { Component, computed, signal } from '@angular/core';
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
  tituloCorto: string;
  tipo: TipoEvento;
  etiqueta: string;
  fechaInicio: string; // 'YYYY-MM-DDTHH:mm:ss'
  fecha: string;       // Texto legible para el inspector
  hora: string;
  ubicacion: string;
  descripcion: string;
  asistentes: Asistente[];
  grupos: GrupoHackathon[];
}

interface EventoCalendarioItem {
  idEvento: number;
  tipo: TipoEvento;
  titulo: string;
  fechaInicio: string;
}

interface DiaCalendario {
  fechaIso: string; // 'YYYY-MM-DD'
  numero: number;
  fueraDeMes: boolean;
  esHoy: boolean;
  eventos: EventoCalendarioItem[];
}

@Component({
  imports: [CrearEvento],
  selector: 'app-eventos',
  styleUrl: './eventos.css',
  templateUrl: './eventos.html',
})
export class Eventos {
  readonly mostrarModalCrearEvento = signal(false);
  readonly filtroActivo = signal<FiltroEvento>('TODOS');

  // Mes visible en el calendario (año + mes, día 1)
  readonly mesActual = signal<Date>(new Date(2026, 11, 1));

  readonly diasSemana = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

  readonly eventos = signal<Evento[]>([
    {
      idEvento: 4,
      titulo: 'Workshop Introducción a TypeScript y Angular',
      tituloCorto: 'Workshop TS',
      tipo: 'CONFERENCIA',
      etiqueta: '2º DAM',
      fechaInicio: '2026-11-20T16:00:00',
      fecha: '20 nov 2026',
      hora: '16:00 - 17:30',
      ubicacion: 'Aula 4',
      descripcion: 'Sesión práctica ya celebrada sobre tipado estricto y señales en Angular.',
      asistentes: [
        { idCursoTajamar: 1042, nombre: 'Ana López' },
        { idCursoTajamar: 1051, nombre: 'Marta Díaz' },
      ],
      grupos: [],
    },
    {
      idEvento: 1,
      titulo: 'Charla IA aplicada al desarrollo',
      tituloCorto: 'Charla IA',
      tipo: 'CONFERENCIA',
      etiqueta: '2º DAM',
      fechaInicio: '2026-12-15T17:00:00',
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
      tituloCorto: 'Hackathon',
      tipo: 'HACKATHON',
      etiqueta: 'FP Informática',
      fechaInicio: '2026-12-18T09:00:00',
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
    {
      idEvento: 3,
      titulo: 'Taller Git & CI/CD en equipos',
      tituloCorto: 'Taller Git',
      tipo: 'CONFERENCIA',
      etiqueta: '1º DAW',
      fechaInicio: '2027-01-14T16:30:00',
      fecha: '14 ene 2027',
      hora: '16:30 - 18:00',
      ubicacion: 'Salón de Actos',
      descripcion: 'Flujos de trabajo con ramas, pull requests y pipelines automatizados.',
      asistentes: [{ idCursoTajamar: 1070, nombre: 'Sofía Navarro' }],
      grupos: [],
    },
  ]);

  readonly eventoSeleccionado = signal<Evento>(this.eventos()[1]);

  readonly etiquetaMesActual = computed(() => {
    const fecha = this.mesActual();
    const texto = fecha.toLocaleDateString('es-ES', {
      month: 'long',
      year: 'numeric',
    });
    return texto.charAt(0).toUpperCase() + texto.slice(1);
  });

  readonly totalEventosCount = computed(() => this.eventos().length);

  readonly conferenciasCount = computed(
    () => this.eventos().filter((e) => e.tipo === 'CONFERENCIA').length
  );

  readonly hackathonsCount = computed(
    () => this.eventos().filter((e) => e.tipo === 'HACKATHON').length
  );

  readonly diasDelMes = computed<DiaCalendario[]>(() => {
    const base = this.mesActual();
    const anio = base.getFullYear();
    const mes = base.getMonth();
    const filtro = this.filtroActivo();

    const eventosFiltrados =
      filtro === 'TODOS'
        ? this.eventos()
        : this.eventos().filter((e) => e.tipo === filtro);

    const eventosPorDia = new Map<string, EventoCalendarioItem[]>();
    for (const ev of eventosFiltrados) {
      const claveDia = ev.fechaInicio.slice(0, 10);
      const lista = eventosPorDia.get(claveDia) ?? [];
      lista.push({
        idEvento: ev.idEvento,
        tipo: ev.tipo,
        titulo: ev.tituloCorto || ev.titulo,
        fechaInicio: ev.fechaInicio,
      });
      eventosPorDia.set(claveDia, lista);
    }

    const primerDiaSemana = new Date(anio, mes, 1).getDay();
    const offsetInicio = primerDiaSemana === 0 ? 6 : primerDiaSemana - 1;

    const totalDiasMes = new Date(anio, mes + 1, 0).getDate();
    const totalDiasMesAnterior = new Date(anio, mes, 0).getDate();

    const totalCeldas = 42;
    const hoyIso = this.formatearFechaIso(new Date());
    const celdas: DiaCalendario[] = [];

    for (let i = 0; i < totalCeldas; i++) {
      let fechaCelda: Date;
      let fueraDeMes = false;

      if (i < offsetInicio) {
        const diaNum = totalDiasMesAnterior - offsetInicio + 1 + i;
        fechaCelda = new Date(anio, mes - 1, diaNum);
        fueraDeMes = true;
      } else if (i < offsetInicio + totalDiasMes) {
        const diaNum = i - offsetInicio + 1;
        fechaCelda = new Date(anio, mes, diaNum);
      } else {
        const diaNum = i - (offsetInicio + totalDiasMes) + 1;
        fechaCelda = new Date(anio, mes + 1, diaNum);
        fueraDeMes = true;
      }

      const fechaIso = this.formatearFechaIso(fechaCelda);

      celdas.push({
        fechaIso,
        numero: fechaCelda.getDate(),
        fueraDeMes,
        esHoy: fechaIso === hoyIso,
        eventos: eventosPorDia.get(fechaIso) ?? [],
      });
    }

    return celdas;
  });

  mesAnterior(): void {
    const actual = this.mesActual();
    this.mesActual.set(new Date(actual.getFullYear(), actual.getMonth() - 1, 1));
  }

  mesSiguiente(): void {
    const actual = this.mesActual();
    this.mesActual.set(new Date(actual.getFullYear(), actual.getMonth() + 1, 1));
  }

  irAMesActual(): void {
    const hoy = new Date();
    this.mesActual.set(new Date(hoy.getFullYear(), hoy.getMonth(), 1));
  }

  seleccionarFiltro(filtro: FiltroEvento): void {
    this.filtroActivo.set(filtro);
  }

  seleccionarEventoPorId(idEvento: number): void {
    const encontrado = this.eventos().find((e) => e.idEvento === idEvento);
    if (encontrado) {
      this.eventoSeleccionado.set(encontrado);
    }
  }

  esEventoPasado(fechaInicioIso: string): boolean {
    return new Date(fechaInicioIso).getTime() < Date.now();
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
    this.cerrarModalCrearEvento();
  }

  private formatearFechaIso(fecha: Date): string {
    const y = fecha.getFullYear();
    const m = String(fecha.getMonth() + 1).padStart(2, '0');
    const d = String(fecha.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
  }
}