import { Routes } from '@angular/router';
import { LessonsComponent } from './lessons';

export const LESSONS_ROUTES: Routes = [
  {
    path: '',
    component: LessonsComponent,
    children: [
      { path: '', redirectTo: '1-4-1', pathMatch: 'full' },
      // ── 1. Introducción a Angular ──────────────────────────────────
      {
        path: '1-4-1',
        title: '1.4.1 · Componentes Standalone',
        loadComponent: () =>
          import('./1-intro-angular/1-4-1-componentes-standalone/componentes-standalone')
            .then(m => m.ComponentesStandaloneComponent),
      },
      {
        path: '1-4-2',
        title: '1.4.2 · Templates y Data Binding',
        loadComponent: () =>
          import('./1-intro-angular/1-4-2-data-binding/data-binding')
            .then(m => m.DataBindingComponent),
      },
      {
        path: '1-4-3',
        title: '1.4.3 · Servicios e Inyección de Dependencias',
        loadComponent: () =>
          import('./1-intro-angular/1-4-3-servicios/servicios')
            .then(m => m.ServiciosComponent),
      },
      // ── 2. TypeScript para Angular ─────────────────────────────────
      {
        path: '2-1-1',
        title: '2.1.1 · Tipos Básicos',
        loadComponent: () =>
          import('./2-typescript/2-1-1-tipos-basicos/tipos-basicos')
            .then(m => m.TiposBasicosComponent),
      },
      {
        path: '2-1-2',
        title: '2.1.2 · Type Aliases vs Interfaces',
        loadComponent: () =>
          import('./2-typescript/2-1-2-aliases-interfaces/aliases-interfaces')
            .then(m => m.AliasesInterfacesComponent),
      },
      {
        path: '2-2-1',
        title: '2.2.1 · Clases y Herencia',
        loadComponent: () =>
          import('./2-typescript/2-2-1-clases-herencia/clases-herencia')
            .then(m => m.ClasesHerenciaComponent),
      },
      {
        path: '2-2-2',
        title: '2.2.2 · Modificadores de Acceso',
        loadComponent: () =>
          import('./2-typescript/2-2-2-modificadores/modificadores')
            .then(m => m.ModificadoresComponent),
      },
      {
        path: '2-2-3',
        title: '2.2.3 · Métodos y Propiedades',
        loadComponent: () =>
          import('./2-typescript/2-2-3-metodos/metodos')
            .then(m => m.MetodosComponent),
      },
      {
        path: '2-3-1',
        title: '2.3.1 · Decoradores',
        loadComponent: () =>
          import('./2-typescript/2-3-1-decoradores/decoradores')
            .then(m => m.DecoradoresComponent),
      },
      {
        path: '2-3-2',
        title: '2.3.2 · Async/Await y Promises',
        loadComponent: () =>
          import('./2-typescript/2-3-2-async-await/async-await')
            .then(m => m.AsyncAwaitComponent),
      },
      // ── 3. Componentes y Arquitectura ──────────────────────────────
      {
        path: '3-1-1',
        title: '3.1.1 · Ciclo de Vida de Componentes',
        loadComponent: () =>
          import('./3-componentes/3-1-1-ciclo-vida/ciclo-vida')
            .then(m => m.CicloVidaComponent),
      },
      {
        path: '3-1-2',
        title: '3.1.2 · @Input y @Output',
        loadComponent: () =>
          import('./3-componentes/3-1-2-input-output/input-output')
            .then(m => m.InputOutputComponent),
      },
      {
        path: '3-1-3',
        title: '3.1.3 · ViewChild y ContentChild',
        loadComponent: () =>
          import('./3-componentes/3-1-3-viewchild/viewchild')
            .then(m => m.ViewChildComponent),
      },
      {
        path: '3-2-1',
        title: '3.2.1 · Templates Avanzados',
        loadComponent: () =>
          import('./3-componentes/3-2-1-templates-avanzados/templates-avanzados')
            .then(m => m.TemplatesAvanzadosComponent),
      },
      {
        path: '3-3-1',
        title: '3.3.1 · Directivas Estructurales',
        loadComponent: () =>
          import('./3-componentes/3-3-1-directivas-estructurales/directivas-estructurales')
            .then(m => m.DirectivasEstructuralesComponent),
      },
      {
        path: '3-3-2',
        title: '3.3.2 · Directivas de Atributo',
        loadComponent: () =>
          import('./3-componentes/3-3-2-directivas-atributo/directivas-atributo')
            .then(m => m.DirectivasAtributoComponent),
      },
      {
        path: '3-3-3',
        title: '3.3.3 · Directivas Personalizadas',
        loadComponent: () =>
          import('./3-componentes/3-3-3-directivas-personalizadas/directivas-personalizadas')
            .then(m => m.DirectivasPersonalizadasComponent),
      },
      {
        path: '3-4-1',
        title: '3.4.1 · Pipes',
        loadComponent: () =>
          import('./3-componentes/3-4-1-pipes/pipes')
            .then(m => m.PipesComponent),
      },
    ],
  },
];
