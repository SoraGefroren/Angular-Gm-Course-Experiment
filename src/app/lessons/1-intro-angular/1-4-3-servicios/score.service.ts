import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScoreService {
  // Estado centralizado del puntaje — compartido entre todos los componentes
  private _puntuacion = signal(0);
  private _nivel      = signal(1);
  private _log        = signal<string[]>([]);

  readonly puntuacion = this._puntuacion.asReadonly();
  readonly nivel      = this._nivel.asReadonly();
  readonly log        = this._log.asReadonly();

  sumarPuntos(puntos: number): void {
    this._puntuacion.update(p => p + puntos);
    this._log.update(l => [`+${puntos} puntos → total: ${this._puntuacion()}`, ...l].slice(0, 8));
    if (this._puntuacion() >= this._nivel() * 500) {
      this._nivel.update(n => n + 1);
      this._log.update(l => [`🎉 ¡Subiste al nivel ${this._nivel()}!`, ...l].slice(0, 8));
    }
  }

  reiniciar(): void {
    this._puntuacion.set(0);
    this._nivel.set(1);
    this._log.set(['🔄 Juego reiniciado']);
  }
}
