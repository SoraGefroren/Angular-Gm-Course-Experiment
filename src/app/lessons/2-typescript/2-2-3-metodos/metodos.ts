import { Component, signal } from '@angular/core';

// ── ScoreManager con getters/setters/static ─────────────────────
class ScoreManager {
  private _puntuacion = 0;
  private static _instancias = 0;

  constructor() { ScoreManager._instancias++; }

  get puntuacion(): number { return this._puntuacion; }

  set puntuacion(valor: number) {
    if (valor >= 0) this._puntuacion = valor;
  }

  static calcularBonus(base: number, multiplicador: number): number {
    return base * multiplicador;
  }

  static getInstancias(): number { return ScoreManager._instancias; }
}

@Component({
  selector: 'app-metodos',
  templateUrl: './metodos.html',
  styleUrl: './metodos.scss',
})
export class MetodosComponent {
  manager = new ScoreManager();
  puntosInput = signal(0);
  setError     = signal('');
  bonusBase    = signal(100);
  bonusMulti   = signal(3);
  log          = signal<string[]>([]);

  useSetter(val: number): void {
    const prev = this.manager.puntuacion;
    this.manager.puntuacion = val;
    if (val < 0) {
      this.setError.set(`❌ El setter rechazó ${val} — puntuación no puede ser negativa`);
      this.log.update(l => [`Setter rechazó: ${val} (< 0)`, ...l].slice(0, 10));
    } else {
      this.setError.set('');
      this.log.update(l => [`Setter: ${prev} → ${this.manager.puntuacion}`, ...l].slice(0, 10));
    }
  }

  get bonusResult(): number {
    return ScoreManager.calcularBonus(this.bonusBase(), this.bonusMulti());
  }

  readonly codeScoreManager = `class ScoreManager {
  private _puntuacion: number = 0;  // _ convención para propiedades privadas

  // GETTER — leer como propiedad: score.puntuacion
  get puntuacion(): number {
    return this._puntuacion;
  }

  // SETTER — escribir con validación: score.puntuacion = 500
  set puntuacion(valor: number) {
    if (valor >= 0) {              // Validación: no acepta negativos
      this._puntuacion = valor;
    }
  }

  // MÉTODO ESTÁTICO — se llama en la clase, no en la instancia
  static calcularBonus(base: number, multi: number): number {
    return base * multi;
  }
}

const score = new ScoreManager();
score.puntuacion = 500;   // usa el setter
console.log(score.puntuacion); // usa el getter → 500

score.puntuacion = -100;  // el setter lo RECHAZA
console.log(score.puntuacion); // sigue siendo 500

// Método estático: se llama en la clase, no en la instancia
const bonus = ScoreManager.calcularBonus(100, 3); // → 300`;
}
