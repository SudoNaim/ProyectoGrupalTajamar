export interface EtiquetaGrupo {
  idEtiqueta: number;
  nombreEtiqueta: string;
}

export type TipoEvento = 'CONFERENCIA' | 'HACKATHON';
export type EstadoEvento = 'PROGRAMADO' | 'EN_CURSO' | 'FINALIZADO' | 'CANCELADO';

export interface Evento {
  idEvento: number;
  titulo: string;
  descripcion?: string;
  tipoEvento: TipoEvento;
  etiqueta: EtiquetaGrupo;
  fechaInicio: string;
  fechaFin: string;
  ubicacion?: string;
  creadoPorIdCursoTajamar: number;
  estado: EstadoEvento;
}

export interface AsistenteConferencia {
  idAsistencia: number;
  idEvento: number;
  idCursoTajamar: number;
  nombreCompleto: string;
  fechaInscripcion: string;
}

export interface MiembroGrupoHackathon {
  idMiembroGrupo: number;
  idGrupo: number;
  idCursoTajamar: number;
  nombreCompleto: string;
  estadoMiembro: 'ACTIVO' | 'SALIO';
}

export interface GrupoHackathon {
  idGrupo: number;
  idEvento: number;
  nombreGrupo: string;
  creadorIdCursoTajamar: number;
  maxMiembros: number;
  miembrosActivos: MiembroGrupoHackathon[];
  completo: boolean;
}
