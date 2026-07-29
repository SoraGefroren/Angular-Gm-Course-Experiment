import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

interface NavLesson {
  path: string;
  number: string;
  title: string;
}

interface NavSection {
  unit: string;
  title: string;
  colorClass: string;
  badgeClass: string;
  lessons: NavLesson[];
}

@Component({
  selector: 'app-lessons',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './lessons.html',
  styleUrl: './lessons.scss',
})
export class LessonsComponent {
  sidebarOpen = signal(true);

  readonly navSections: NavSection[] = [
    {
      unit: '1',
      title: 'Introducción a Angular',
      colorClass: 'text-amber-400',
      badgeClass: 'bg-amber-500/20 text-amber-400 border-amber-500/30',
      lessons: [
        { path: '1-4-1', number: '1.4.1', title: 'Componentes Standalone' },
        { path: '1-4-2', number: '1.4.2', title: 'Templates y Data Binding' },
        { path: '1-4-3', number: '1.4.3', title: 'Servicios e Inyección' },
      ],
    },
    {
      unit: '2',
      title: 'TypeScript para Angular',
      colorClass: 'text-blue-400',
      badgeClass: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
      lessons: [
        { path: '2-1-1', number: '2.1.1', title: 'Tipos Básicos' },
        { path: '2-1-2', number: '2.1.2', title: 'Type Aliases vs Interfaces' },
        { path: '2-2-1', number: '2.2.1', title: 'Clases y Herencia' },
        { path: '2-2-2', number: '2.2.2', title: 'Modificadores de Acceso' },
        { path: '2-2-3', number: '2.2.3', title: 'Métodos y Propiedades' },
        { path: '2-3-1', number: '2.3.1', title: 'Decoradores' },
        { path: '2-3-2', number: '2.3.2', title: 'Async/Await y Promises' },
      ],
    },
    {
      unit: '3',
      title: 'Componentes y Arquitectura',
      colorClass: 'text-emerald-400',
      badgeClass: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30',
      lessons: [
        { path: '3-1-1', number: '3.1.1', title: 'Ciclo de Vida' },
        { path: '3-1-2', number: '3.1.2', title: '@Input y @Output' },
        { path: '3-1-3', number: '3.1.3', title: 'ViewChild y ContentChild' },
        { path: '3-2-1', number: '3.2.1', title: 'Templates Avanzados' },
        { path: '3-3-1', number: '3.3.1', title: 'Directivas Estructurales' },
        { path: '3-3-2', number: '3.3.2', title: 'Directivas de Atributo' },
        { path: '3-3-3', number: '3.3.3', title: 'Directivas Personalizadas' },
        { path: '3-4-1', number: '3.4.1', title: 'Pipes' },
      ],
    },
  ];

  toggleSidebar(): void {
    this.sidebarOpen.update(v => !v);
  }
}
