import { Component, OnInit, OnDestroy, signal } from '@angular/core';
import { TemporizadorDemoComponent } from './temporizador-demo';

@Component({
  selector: 'app-ciclo-vida',
  imports: [TemporizadorDemoComponent],
  templateUrl: './ciclo-vida.html',
  styleUrl: './ciclo-vida.scss',
})
export class CicloVidaComponent implements OnInit, OnDestroy {
  // Controles del demo
  mostrarTimer = signal(true);
  timerActivo  = signal(true);
  duracion     = signal(10);
  log          = signal<{ hook: string; msg: string; ts: string }[]>([]);

  private addLog(hook: string, msg: string): void {
    const ts = new Date().toLocaleTimeString('es', { hour12: false });
    this.log.update(l => [{ hook, msg, ts }, ...l].slice(0, 20));
  }

  ngOnInit(): void {
    this.addLog('ngOnInit', 'CicloVidaComponent inicializado');
  }

  ngOnDestroy(): void {
    this.addLog('ngOnDestroy', 'CicloVidaComponent destruido — ¡limpia aquí tus suscripciones!');
  }

  onTick(t: number): void {
    this.addLog('(tick)', `Temporizador emitió: ${t}`);
  }

  toggleTimer(): void {
    this.mostrarTimer.update(v => !v);
    if (this.mostrarTimer()) {
      this.addLog('DOM', 'Temporizador montado en el DOM → ngOnInit del hijo');
    } else {
      this.addLog('DOM', 'Temporizador removido del DOM → ngOnDestroy del hijo');
    }
  }

  changeDuracion(d: number): void {
    this.duracion.set(d);
    this.addLog('ngOnChanges', `@Input duracion cambió a ${d} → ngOnChanges en hijo`);
  }

  clearLog(): void { this.log.set([]); }

  readonly codeLifecycle = `import { Component, OnInit, OnDestroy, OnChanges, Input, SimpleChanges } from '@angular/core';

@Component({ selector: 'app-temporizador' })
export class TemporizadorComponent implements OnInit, OnDestroy, OnChanges {
  @Input() duracion = 10;   // viene del padre
  @Input() activo   = true;
  tiempoRestante = 0;
  private intervalo: any;

  // ① Cuando cambia un @Input
  ngOnChanges(cambios: SimpleChanges): void {
    if (cambios['duracion']) {
      this.tiempoRestante = this.duracion;
    }
  }

  // ② Una vez al inicializar — ideal para cargar datos
  ngOnInit(): void {
    this.tiempoRestante = this.duracion;
    this.intervalo = setInterval(() => {
      if (this.tiempoRestante > 0) this.tiempoRestante--;
      else clearInterval(this.intervalo);
    }, 1000);
  }

  // ③ Al destruir — ¡SIEMPRE limpia aquí!
  ngOnDestroy(): void {
    clearInterval(this.intervalo);  // evita memory leaks
  }
}`;
}
