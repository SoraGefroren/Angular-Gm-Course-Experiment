import { Component, signal } from '@angular/core';
import { NgClass, NgStyle, KeyValuePipe, DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-directivas-atributo',
  imports: [NgClass, NgStyle, KeyValuePipe, DecimalPipe],
  templateUrl: './directivas-atributo.html',
  styleUrl: './directivas-atributo.scss',
})
export class DirectivasAtributoComponent {
  // ── NgClass demo ──────────────────────────────────────────────
  vida           = signal(80);
  estaActivo     = signal(true);
  tieneEscudo    = signal(false);
  tieneBoost     = signal(false);
  estadoJuego    = signal<'jugando' | 'pausa' | 'gameOver'>('jugando');

  get nivelVida(): 'full' | 'medio' | 'bajo' | 'critico' {
    const v = this.vida();
    if (v > 70) return 'full';
    if (v > 40) return 'medio';
    if (v > 15) return 'bajo';
    return 'critico';
  }

  // NgClass — sintaxis objeto
  get hudClases(): Record<string, boolean> {
    return {
      'hud-activo':    this.estaActivo(),
      'hud-escudo':    this.tieneEscudo(),
      'hud-boost':     this.tieneBoost(),
      'hud-peligro':   this.vida() <= 30,
      'hud-game-over': this.estadoJuego() === 'gameOver',
    };
  }

  // ── NgStyle demo ───────────────────────────────────────────────
  colorTexto    = signal('#34d399');
  tamanoFuente  = signal(16);
  opacidad      = signal(100);
  rotacion      = signal(0);

  get estilosNave(): Record<string, string> {
    return {
      'color':      this.colorTexto(),
      'font-size':  this.tamanoFuente() + 'px',
      'opacity':    (this.opacidad() / 100).toString(),
      'transform':  `rotate(${this.rotacion()}deg)`,
      'transition': 'all 0.2s ease',
    };
  }

  // ── Código de referencia ───────────────────────────────────────
  readonly codeNgClass = `<!-- ── Sintaxis objeto: { 'clase': condicion } ────────── -->
<div [ngClass]="{
  'activo':    estaActivo,
  'escudo':    tieneEscudo,
  'peligro':   vida < 30,
  'game-over': estadoJuego === 'gameOver'
}">HUD del jugador</div>

<!-- ── [class.nombre] — shorthand para una clase ──────── -->
<div [class.peligro]="vida < 30">¡HP Crítico!</div>
<div [class.activo]="estaActivo">Jugador</div>

<!-- ── Sintaxis array ──────────────────────────────────── -->
<div [ngClass]="['base', nivelVida, estaActivo ? 'on' : 'off']">
  Elemento
</div>`;

  readonly codeNgStyle = `<!-- ── Sintaxis objeto ─────────────────────────────────── -->
<div [ngStyle]="{
  'color':     colorTexto,
  'font-size': tamano + 'px',
  'opacity':   vida / 100,
  'transform': 'rotate(' + angulo + 'deg)'
}">Texto dinámico</div>

<!-- ── [style.prop] — shorthand para un estilo ─────────── -->
<div [style.color]="colorTexto">Texto</div>
<div [style.font-size.px]="tamano">Texto</div>   <!-- .px agrega la unidad -->
<div [style.opacity]="vida / 100">Fondo</div>

<!-- ── Ambas directivas pueden combinarse ─────────────── -->
<div [ngClass]="hudClases" [ngStyle]="estilosHUD">HUD</div>`;
}
