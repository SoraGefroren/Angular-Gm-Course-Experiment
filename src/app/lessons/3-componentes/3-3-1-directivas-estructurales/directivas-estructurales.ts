import { Component, signal } from '@angular/core';

type EstadoJuego = 'menu' | 'jugando' | 'pausa' | 'gameOver';
interface Enemigo { id: number; nombre: string; tipo: 'basico' | 'jefe'; vidas: number; }

@Component({
  selector: 'app-directivas-estructurales',
  templateUrl: './directivas-estructurales.html',
  styleUrl: './directivas-estructurales.scss',
})
export class DirectivasEstructuralesComponent {
  // ── @if demo ───────────────────────────────────────────────────
  vidas        = signal(3);
  mostrarBonus = signal(false);

  // ── @for demo ──────────────────────────────────────────────────
  enemigos = signal<Enemigo[]>([
    { id: 1, nombre: 'Alien-A',  tipo: 'basico', vidas: 1 },
    { id: 2, nombre: 'Alien-B',  tipo: 'basico', vidas: 2 },
    { id: 3, nombre: 'Boss-Zyx', tipo: 'jefe',   vidas: 5 },
  ]);
  private nextId = 4;

  addVida():    void { this.vidas.update(v => Math.min(v + 1, 5)); }
  removeVida():  void { this.vidas.update(v => Math.max(v - 1, -1)); }

  /** Returns an array [0..n-1] for @for heart display */
  vidasArray(n: number): number[] {
    return Array.from({ length: Math.max(0, n) }, (_, i) => i);
  }

  eliminarEnemigo(id: number): void {
    this.enemigos.update(list => list.filter(e => e.id !== id));
  }
  agregarEnemigo(): void {
    this.enemigos.update(list => [
      ...list,
      { id: this.nextId++, nombre: `Alien-${String.fromCharCode(64 + this.nextId)}`, tipo: 'basico', vidas: 1 }
    ]);
  }

  // ── @switch demo ───────────────────────────────────────────────
  estadoJuego = signal<EstadoJuego>('menu');
  readonly estados: EstadoJuego[] = ['menu', 'jugando', 'pausa', 'gameOver'];

  readonly codeIf = `<!-- ── @if (Angular 17+ — nueva sintaxis) ──────────────── -->
@if (vidas > 0) {
  <p>❤️ ¡Sigue jugando! Vidas: {{ vidas }}</p>
} @else if (vidas === 0) {
  <p>💀 Game Over</p>
} @else {
  <p>Estado inesperado</p>
}

<!-- ── *ngIf (forma clásica — sigue siendo válida) ─────── -->
<p *ngIf="vidas > 0">❤️ Sigue jugando</p>

<!-- Con bloque @else + ng-template clásico -->
<ng-container *ngIf="vidas > 0; else sinVidas">
  <p>¡Sigue jugando!</p>
</ng-container>
<ng-template #sinVidas><p>Game Over</p></ng-template>`;

  readonly codeFor = `<!-- ── @for (Angular 17+) — con track y @empty ─────────── -->
@for (enemigo of enemigos; track enemigo.id) {
  <div>
    {{ $index + 1 }}. {{ enemigo.nombre }}
    @if ($first) { ← primero }
    @if ($last)  { ← último  }
  </div>
} @empty {
  <p>No hay enemigos 🎉</p>
}
<!-- Variables: $index, $first, $last, $even, $odd, $count -->

<!-- ── *ngFor (forma clásica) ──────────────────────────── -->
<div *ngFor="let e of enemigos; let i = index; trackBy: trackById">
  {{ i + 1 }}. {{ e.nombre }}
</div>

<!-- ⚠️ track / trackBy es OBLIGATORIO para performance -->`;

  readonly codeSwitch = `<!-- ── @switch (Angular 17+) ──────────────────────────── -->
@switch (estadoJuego) {
  @case ('menu')     { <app-menu />      }
  @case ('jugando')  { <app-gameplay />  }
  @case ('pausa')    { <app-pausa />     }
  @case ('gameOver') { <app-game-over /> }
  @default           { <p>Desconocido</p> }
}

<!-- ── ngSwitch (forma clásica) ──────────────────────── -->
<div [ngSwitch]="estadoJuego">
  <app-menu      *ngSwitchCase="'menu'">    </app-menu>
  <app-gameplay  *ngSwitchCase="'jugando'"> </app-gameplay>
  <p             *ngSwitchDefault>          Desconocido</p>
</div>`;
}
