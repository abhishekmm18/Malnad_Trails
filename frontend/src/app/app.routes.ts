import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'MalnadOfftrail | Explore Malnad',
    loadComponent: () => import('./features/home/pages/home/home').then((m) => m.Home),
  },
  { path: 'enquiry', title: 'Adventure enquiry | MalnadOfftrail', loadComponent: () => import('./features/enquiry/enquiry').then(m => m.Enquiry) },
  { path: 'adventures/:slug', title: 'Adventure | MalnadOfftrail', loadComponent: () => import('./features/adventures/adventure-detail').then(m => m.AdventureDetail) },
  { path: 'malnad-menu', title: 'Malnad Menu | MalnadOfftrail', loadComponent: () => import('./features/food/food-menu').then(m => m.FoodMenu) },
  { path: '**', redirectTo: '' },
];
