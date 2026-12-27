import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'MalnadTrails | Explore Malnad',
    loadComponent: () => import('./features/home/pages/home/home').then((m) => m.Home),
  },
  { path: 'enquiry', title: 'Adventure enquiry | MalnadTrails', loadComponent: () => import('./features/enquiry/enquiry').then(m => m.Enquiry) },
  { path: 'adventures/:slug', title: 'Adventure | MalnadTrails', loadComponent: () => import('./features/adventures/adventure-detail').then(m => m.AdventureDetail) },
  { path: '**', redirectTo: '' },
];
