import { Routes } from '@angular/router';
import { Login } from './components/login/login';
import { Eventos } from './components/eventos/eventos';
import { Trayectos } from './components/trayectos/trayectos';
import { Perfil } from './components/perfil/perfil';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'eventos', component: Eventos },
  { path: 'trayectos', component: Trayectos },
  { path: 'perfil', component: Perfil },
  { path: '**', redirectTo: 'login' },
];
