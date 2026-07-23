import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-data-binding',
  imports: [FormsModule],
  templateUrl: './data-binding.html',
  styleUrl: './data-binding.scss',
})
export class DataBindingComponent {
  // ── 1. Interpolación ──────────────────────────────────────────
  nombreJuego = signal('Space Invaders Angular');
  puntuacion  = signal(1500);

  // ── 2. Property Binding ───────────────────────────────────────
  imagenUrl         = signal('https://placehold.co/80x80/1e293b/a5b4fc?text=🚀');
  botonDesactivado  = signal(true);

  // ── 3. Event Binding ──────────────────────────────────────────
  contadorEventos = signal(0);
  ultimoEvento    = signal('—');
  colorNave       = signal('#60a5fa');

  manejarClic(): void {
    this.contadorEventos.update(n => n + 10);
    this.ultimoEvento.set('click en botón');
  }

  manejarMouseover(): void {
    this.ultimoEvento.set('mouseover en nave 🚀');
  }

  manejarTecla(event: KeyboardEvent): void {
    this.ultimoEvento.set(`keydown → "${event.key}"`);
  }

  // ── 4. Two-Way Binding ────────────────────────────────────────
  nombreJugador = signal('Héroe');
  twowayModel   = 'Héroe'; // ngModel uses plain property

  syncSignal(value: string): void {
    this.nombreJugador.set(value);
  }

  // ── Código de referencia ──────────────────────────────────────
  readonly codeInterpolacion = `// TypeScript
export class AppComponent {
  nombreJuego = 'Space Invaders Angular';
  puntuacion  = 1500;
}

<!-- HTML -->
<h1>{{ nombreJuego }}</h1>
<p>Puntuación: {{ puntuacion }}</p>`;

  readonly codePropertyBinding = `// TypeScript
imagenUrl        = 'assets/nave.png';
botonDesactivado = true;

<!-- HTML — los [] indican que el valor viene de TypeScript -->
<img [src]="imagenUrl" alt="Nave espacial">
<button [disabled]="botonDesactivado">Disparar</button>`;

  readonly codeEventBinding = `// TypeScript
puntuacion = 0;

incrementar() {
  this.puntuacion += 10;
}

<!-- HTML — los () capturan eventos del DOM -->
<button (click)="incrementar()">+10 puntos</button>
<input (keydown)="manejarTecla($event)">`;

  readonly codeTwoWay = `// Requiere importar FormsModule
<!-- [(ngModel)] = Property Binding + Event Binding en uno -->
<input [(ngModel)]="nombreJugador">
<p>Hola, {{ nombreJugador }}!</p>`;
}
