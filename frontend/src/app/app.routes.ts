import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'MalnadTrails | Explore Malnad',
    loadComponent: () => import('./features/home/pages/home/home').then((m) => m.Home),
  },
  { path: '**', redirectTo: '' },
];
