import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-componentes-standalone',
  templateUrl: './componentes-standalone.html',
  styleUrl: './componentes-standalone.scss',
})
export class ComponentesStandaloneComponent {
  // ── Demo interactivo ───────────────────────────────────────────
  // Aquí simulamos las propiedades de un componente que el alumno puede editar
  selectorValue = signal('app-mi-componente');
  titleValue    = signal('Mi Primer Componente');
  showDecorator = signal(true);

  readonly partsCode = `import { Component } from '@angular/core';

@Component({
  selector: 'app-mi-componente',   // ① Etiqueta HTML personalizada
  template: \`
    <h2>{{ titulo }}</h2>
    <p>¡Soy un componente Angular!</p>
  \`,
  styles: [\`
    h2 { color: #f59e0b; }
  \`],
})
export class MiComponente {
  titulo = 'Hola desde TypeScript';  // ② Propiedad de clase
}`;

  readonly usageCode = `<!-- En cualquier template padre -->
<app-mi-componente></app-mi-componente>`;

  updateSelector(event: Event): void {
    this.selectorValue.set((event.target as HTMLInputElement).value);
  }

  updateTitle(event: Event): void {
    this.titleValue.set((event.target as HTMLInputElement).value);
  }
}
