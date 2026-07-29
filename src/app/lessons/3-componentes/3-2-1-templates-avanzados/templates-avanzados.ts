import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-templates-avanzados',
  imports: [FormsModule],
  templateUrl: './templates-avanzados.html',
  styleUrl: './templates-avanzados.scss',
})
export class TemplatesAvanzadosComponent {
  // ── Property Binding avanzado ──────────────────────────────────
  vida          = signal(75);
  colorNave     = signal('#60a5fa');
  esVisible     = signal(true);
  tieneEscudo   = signal(false);

  get estadoVida(): 'saludable' | 'herido' | 'critico' {
    const v = this.vida();
    if (v > 60) return 'saludable';
    if (v > 30) return 'herido';
    return 'critico';
  }

  // ── Event Binding / $event ─────────────────────────────────────
  log          = signal<string[]>([]);
  inputModel   = 'Héroe';

  private addLog(msg: string): void {
    this.log.update(l => [msg, ...l].slice(0, 8));
  }

  onMouseEnter(): void { this.addLog('(mouseenter) → cursor sobre la nave'); }
  onMouseLeave(): void { this.addLog('(mouseleave) → cursor salió de la nave'); }
  onKeyDown(e: KeyboardEvent): void {
    this.addLog(`(keydown) key="${e.key}"  code="${e.code}"`);
  }
  onInputEvent(e: Event): void {
    const val = (e.target as HTMLInputElement).value;
    this.addLog(`(input) → $event.target.value = "${val}"`);
  }

  // ── Template Reference Variables ───────────────────────────────
  buscarConRef(valor: string): void {
    this.addLog(`Template ref (#campo.value) → "${valor}"`);
  }

  clearLog(): void { this.log.set([]); }

  // ── Código de referencia ───────────────────────────────────────
  readonly codePropertyBinding = `<!-- ── Clase condicional (shorthand) ──────────────────── -->
<div [class.peligro]="vida < 30">¡Peligro!</div>
<div [class.escudo]="tieneEscudo">Nave</div>

<!-- ── Estilo dinámico con unidad integrada ────────────── -->
<div [style.width.%]="vida">Barra de vida</div>    <!-- .% agrega la unidad -->
<div [style.color]="colorNave">Texto</div>
<div [style.transform]="'rotate(' + angulo + 'deg)'">Nave</div>

<!-- ── Atributos HTML (cuando no son props del DOM) ─────── -->
<td [attr.colspan]="columnas">Celda</td>
<input [attr.aria-label]="descripcion">`;

  readonly codeEventBinding = `<!-- ── $event: el objeto del evento DOM ──────────────── -->
<button (click)="onClick($event)">         <!-- MouseEvent   -->
<input  (input)="onInput($event)">         <!-- InputEvent   -->
<div    (keydown)="onKey($event)">         <!-- KeyboardEvent -->
<form   (submit)="onSubmit($event)">       <!-- SubmitEvent  -->

<!-- ── Filtrar tecla directamente en template ────────────── -->
<input (keydown.enter)="onEnter()">
<input (keydown.escape)="onEscape()">

<!-- ── Múltiples eventos en el mismo elemento ───────────── -->
<div
  (mouseenter)="onHover()"
  (mouseleave)="onLeave()"
  (click)="onClic()"
>Nave espacial</div>`;

  readonly codeTemplateRef = `<!-- ── Template Reference Variable con # ───────────────── -->

<!-- 1. Leer valor SIN ngModel (sin importar FormsModule) -->
<input #campoBusqueda type="text" placeholder="Buscar...">
<button (click)="buscar(campoBusqueda.value)">🔍 Buscar</button>
<!--  campoBusqueda.value disponible directamente en el template -->

<!-- 2. Llamar método de componente hijo desde el padre -->
<app-temporizador #timer [duracion]="60"></app-temporizador>
<button (click)="timer.reiniciar()">⏱ Reiniciar</button>

<!-- 3. Acceso desde TypeScript con @ViewChild -->
// En .ts  →  @ViewChild('campoBusqueda') inputRef!: ElementRef;
// Disponible en ngAfterViewInit: this.inputRef.nativeElement.focus();`;
}
