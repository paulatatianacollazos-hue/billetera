import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Dashboar } from './dashboar/dashboar';
import { Inicio } from './inicio/inicio';
import { authGuard } from './auth.guard';
import { Pagar } from './pagar/pagar';

export const routes: Routes = [
  {
    path: 'login',
    component: Login
  },
  {
    path: 'inicio',
    component: Inicio,
    canActivate: [authGuard]
  },
  {
    path: 'dashboar',
    component: Dashboar,
    canActivate: [authGuard]
  },
  {
    path: 'pagar',
    component: Pagar,
    canActivate: [authGuard]
  },
  {
    path: '**',
    redirectTo: 'login'
  }
];
