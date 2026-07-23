import { Component, input, output, OnInit, OnDestroy, OnChanges, SimpleChanges } from '@angular/core';

@Component({
  selector: 'app-temporizador-demo',
  template: `
    <div class="timer-widget">
      <div class="timer-label">Temporizador ({{ duracion() }}s)</div>
      <div class="timer-display">{{ tiempoRestante }}</div>
      <div class="timer-status">{{ activo() ? '▶ corriendo' : '⏸ detenido' }}</div>
    </div>
  `,
  styles: [`
    .timer-widget {
      background: #1e293b;
      border: 1px solid #334155;
      border-radius: 10px;
      padding: 14px;
      text-align: center;
    }
    .timer-label   { font-size: 0.7rem; color: #475569; text-transform: uppercase; margin-bottom: 4px; }
    .timer-display { font-size: 1.6rem; font-weight: 700; font-family: monospace; color: #fbbf24; }
    .timer-status  { font-size: 0.72rem; color: #64748b; margin-top: 4px; }
  `],
})
export class TemporizadorDemoComponent implements OnInit, OnDestroy, OnChanges {
  duracion = input<number>(10);
  activo   = input<boolean>(true);
  tick     = output<number>();

  tiempoRestante = 0;
  private intervalo: ReturnType<typeof setInterval> | null = null;

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['duracion']) {
      this.tiempoRestante = this.duracion();
    }
    if (changes['activo']) {
      this.activo() ? this.iniciarTimer() : this.detenerTimer();
    }
  }

  ngOnInit(): void {
    this.tiempoRestante = this.duracion();
    if (this.activo()) this.iniciarTimer();
  }

  ngOnDestroy(): void {
    this.detenerTimer();
  }

  private iniciarTimer(): void {
    this.detenerTimer();
    this.intervalo = setInterval(() => {
      if (this.tiempoRestante > 0) {
        this.tiempoRestante--;
        this.tick.emit(this.tiempoRestante);
      } else {
        this.detenerTimer();
      }
    }, 1000);
  }

  private detenerTimer(): void {
    if (this.intervalo) {
      clearInterval(this.intervalo);
      this.intervalo = null;
    }
  }
}
