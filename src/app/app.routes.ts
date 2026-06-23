import { Routes } from '@angular/router';
import { AuthGuard } from './inlges/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'bienvenida',
    pathMatch: 'full',
  },
  {
    path: 'bienvenida',
    loadComponent: () => import('./bienvenida/bienvenida.page').then((m) => m.BienvenidaPage),
  },
  {
    path: 'login',
    loadComponent: () => import('./login/iniciar-sesion.page').then((m) => m.IniciarSesionPage),
  },
  {
    path: 'search',
    loadComponent: () => import('./buscar/buscar.page').then((m) => m.BuscarPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'buses',
    loadComponent: () => import('./buses/buses.page').then((m) => m.BusesPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'seats',
    loadComponent: () => import('./asientos/asientos.page').then((m) => m.AsientosPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'passengers',
    loadComponent: () => import('./pasajeros/pasajeros.page').then((m) => m.PasajerosPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'payment',
    loadComponent: () => import('./pago/pago.page').then((m) => m.PagoPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'confirmation',
    loadComponent: () => import('./confirmacion/confirmacion.page').then((m) => m.ConfirmacionPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'mis-boletos',
    loadComponent: () => import('./menu/mis-boletos/mis-boletos.page').then((m) => m.MisBoletosPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'perfil',
    loadComponent: () => import('./menu/perfil/perfil.page').then((m) => m.PerfilPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'configuracion',
    loadComponent: () => import('./menu/configuracion/configuracion.page').then((m) => m.ConfiguracionPage),
    canActivate: [AuthGuard]
  },
  {
    path: 'ayuda',
    loadComponent: () => import('./menu/ayuda/ayuda.page').then((m) => m.AyudaPage),
    canActivate: [AuthGuard]
  }
];