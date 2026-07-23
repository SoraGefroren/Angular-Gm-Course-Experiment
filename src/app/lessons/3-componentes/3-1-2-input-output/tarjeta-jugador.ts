import { Component, input, output } from '@angular/core';

export interface JugadorCard {
  nombre: string;
  vidas: number;
  puntuacion: number;
}

@Component({
  selector: 'app-tarjeta-jugador',
  template: `
    <div class="tarjeta" [class.tarjeta--seleccionada]="seleccionado()">
      <div class="t-header">
        <span class="t-nombre">{{ jugador().nombre }}</span>
        @if (seleccionado()) { <span class="t-sel-badge">✓ Seleccionado</span> }
      </div>
      <div class="t-stats">
        <div class="t-stat">
          <span class="t-label">Vidas</span>
          <span class="t-val">{{ '❤️'.repeat(jugador().vidas) }}</span>
        </div>
        <div class="t-stat">
          <span class="t-label">Puntos</span>
          <span class="t-val pts">{{ jugador().puntuacion }}</span>
        </div>
      </div>
      <div class="t-btns">
        <button class="t-btn" (click)="onSeleccionar()">Seleccionar</button>
        <button class="t-btn t-btn-red" (click)="onEliminar()">Eliminar</button>
      </div>
    </div>
  `,
  styles: [`
    .tarjeta {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 14px;
      transition: border-color 0.15s;
      &--seleccionada { border-color: #f59e0b; box-shadow: 0 0 0 2px rgba(245,158,11,0.2); }
    }
    .t-header { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }
    .t-nombre { font-weight: 700; color: #a5b4fc; font-size: 0.9rem; }
    .t-sel-badge { font-size: 0.65rem; background: rgba(245,158,11,0.15); color: #fbbf24; padding: 2px 6px; border-radius: 4px; border: 1px solid rgba(245,158,11,0.3); }
    .t-stats { display: flex; gap: 12px; margin-bottom: 10px; }
    .t-stat { display: flex; flex-direction: column; gap: 2px; }
    .t-label { font-size: 0.65rem; color: #475569; text-transform: uppercase; }
    .t-val { font-size: 0.85rem; color: #e2e8f0; }
    .pts { color: #fbbf24; font-family: monospace; font-weight: 700; }
    .t-btns { display: flex; gap: 6px; }
    .t-btn { flex: 1; padding: 5px 0; background: #334155; border: none; border-radius: 6px; color: #cbd5e1; font-size: 0.72rem; cursor: pointer; transition: background 0.12s; &:hover { background: #475569; } }
    .t-btn-red { background: rgba(239,68,68,0.1); color: #f87171; &:hover { background: rgba(239,68,68,0.2); } }
  `],
})
export class TarjetaJugadorComponent {
  // signal-based inputs (Angular 17+)
  jugador      = input.required<JugadorCard>();
  seleccionado = input<boolean>(false);

  // signal-based outputs
  jugadorSeleccionado = output<JugadorCard>();
  jugadorEliminado    = output<string>();   // emite el nombre

  onSeleccionar(): void {
    this.jugadorSeleccionado.emit(this.jugador());
  }

  onEliminar(): void {
    this.jugadorEliminado.emit(this.jugador().nombre);
  }
}
