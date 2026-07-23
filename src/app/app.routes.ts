import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'lessons',
    loadChildren: () =>
      import('./lessons/lessons.routes').then(m => m.LESSONS_ROUTES),
  },
  { path: '', redirectTo: 'lessons', pathMatch: 'full' },
  { path: '**', redirectTo: 'lessons' },
];
