import { Component, signal } from '@angular/core';
import { TarjetaJugadorComponent, JugadorCard } from './tarjeta-jugador';

@Component({
  selector: 'app-input-output',
  imports: [TarjetaJugadorComponent],
  templateUrl: './input-output.html',
  styleUrl: './input-output.scss',
})
export class InputOutputComponent {
  jugadores = signal<JugadorCard[]>([
    { nombre: 'Héroe Alpha', vidas: 3, puntuacion: 1500 },
    { nombre: 'Guerrero Beta', vidas: 2, puntuacion: 2800 },
    { nombre: 'Mago Gamma', vidas: 1, puntuacion: 500 },
  ]);

  jugadorSeleccionado = signal<JugadorCard | null>(null);
  log = signal<string[]>([]);

  nuevoNombre = signal('');

  onJugadorSeleccionado(j: JugadorCard): void {
    this.jugadorSeleccionado.set(j);
    this.log.update(l => [`↑ Output: jugadorSeleccionado emitió "${j.nombre}"`, ...l].slice(0, 10));
  }

  onJugadorEliminado(nombre: string): void {
    this.jugadores.update(list => list.filter(j => j.nombre !== nombre));
    if (this.jugadorSeleccionado()?.nombre === nombre) this.jugadorSeleccionado.set(null);
    this.log.update(l => [`↑ Output: jugadorEliminado emitió "${nombre}"`, ...l].slice(0, 10));
  }

  agregarJugador(): void {
    if (!this.nuevoNombre().trim()) return;
    this.jugadores.update(l => [...l, { nombre: this.nuevoNombre().trim(), vidas: 3, puntuacion: 0 }]);
    this.log.update(l => [`↓ Input: nuevo jugador "${this.nuevoNombre()}" añadido`, ...l].slice(0, 10));
    this.nuevoNombre.set('');
  }

  readonly codePadre = `// padre.ts
export class PadreComponent {
  jugadores = [
    { nombre: 'Héroe', vidas: 3, puntuacion: 1500 },
  ];
  seleccionado: Jugador | null = null;

  onSeleccionado(j: Jugador): void {    // recibe el @Output del hijo
    this.seleccionado = j;
  }
  onEliminado(nombre: string): void {
    this.jugadores = this.jugadores.filter(j => j.nombre !== nombre);
  }
}`;

  readonly codeTemplate = `<!-- padre.html -->
<app-tarjeta-jugador
  *ngFor="let j of jugadores"
  [jugador]="j"                              <!-- @Input: pasa datos al hijo -->
  [seleccionado]="seleccionado?.nombre === j.nombre"
  (jugadorSeleccionado)="onSeleccionado($event)"  <!-- @Output: escucha eventos -->
  (jugadorEliminado)="onEliminado($event)"
/>`;

  readonly codeHijo = `// hijo.ts — TarjetaJugadorComponent
export class TarjetaJugadorComponent {
  // Angular 17+ signal-based (forma moderna):
  jugador      = input.required<Jugador>();   // @Input
  seleccionado = input<boolean>(false);       // @Input con default

  jugadorSeleccionado = output<Jugador>();    // @Output
  jugadorEliminado    = output<string>();

  onSeleccionar(): void {
    this.jugadorSeleccionado.emit(this.jugador());
  }
}`;
}
