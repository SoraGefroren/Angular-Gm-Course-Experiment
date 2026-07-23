import { Component, inject } from '@angular/core';
import { ScoreService } from './score.service';

@Component({
  selector: 'app-servicios',
  templateUrl: './servicios.html',
  styleUrl: './servicios.scss',
})
export class ServiciosComponent {
  // Angular inyecta el servicio — misma instancia compartida
  protected readonly score = inject(ScoreService);

  readonly codeService = `// score.service.ts
import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ScoreService {
  private _puntuacion = signal(0);
  readonly puntuacion = this._puntuacion.asReadonly();

  sumarPuntos(puntos: number): void {
    this._puntuacion.update(p => p + puntos);
  }
  reiniciar(): void { this._puntuacion.set(0); }
}`;

  readonly codeUsage = `// componente.ts — usando el servicio
import { inject } from '@angular/core';
import { ScoreService } from './score.service';

export class JugadorComponent {
  // inject() es la forma moderna de inyectar dependencias
  readonly score = inject(ScoreService);

  disparar(): void {
    this.score.sumarPuntos(50);  // Actualiza el estado compartido
  }
}

// Forma clásica con constructor:
// constructor(private score: ScoreService) {}`;
}
