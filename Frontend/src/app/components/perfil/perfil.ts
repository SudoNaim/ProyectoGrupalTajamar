import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-perfil',
  styleUrl: './perfil.css',
  templateUrl: './perfil.html',
})
export class Perfil {
  readonly usuario = {
    idCursoTajamar: 1042,
    nombre: 'Nombre',
    apellidos: 'Apellidos',
    emailInstitucional: 'alumno@tajamar365.com',
    rol: 'Alumno',
    curso: '2º DAM',
  };
}
