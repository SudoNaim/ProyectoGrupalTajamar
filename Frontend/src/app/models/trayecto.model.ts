export interface Ubicacion {
  idUbicacion: number;
  direccionTexto: string;
  latitud: number;
  longitud: number;
  placeIdGoogle?: string;
}

export type TipoTrayecto = 'RECURRENTE' | 'EVENTO';
export type ModalidadTrayecto = 'SOLO_IDA' | 'SOLO_VUELTA' | 'IDA_Y_VUELTA';
export type EstadoTrayecto = 'ACTIVO' | 'FINALIZADO' | 'CANCELADO';

export interface Trayecto {
  idTrayecto: number;
  conductorIdCursoTajamar: number;
  nombreConductor: string;
  tipoTrayecto: TipoTrayecto;
  idEvento?: number;
  modalidad: ModalidadTrayecto;
  origen: Ubicacion;
  destino: Ubicacion;
  fechaHoraSalida: string;
  fechaHoraRegreso?: string;
  plazasTotales: number;
  plazasOcupadas: number;
  plazasDisponibles: number;
  divideGastos: boolean;
  descripcionReglas?: string;
  estadoAdministrativo: EstadoTrayecto;
  diasRecurrencia?: number[];
}
