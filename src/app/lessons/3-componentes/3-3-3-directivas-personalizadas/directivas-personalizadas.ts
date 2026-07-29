import { Component, signal } from '@angular/core';
import { ResaltarDirective } from './resaltar.directive';
import { ParpadearDirective } from './parpadear.directive';

@Component({
  selector: 'app-directivas-personalizadas',
  imports: [ResaltarDirective, ParpadearDirective],
  templateUrl: './directivas-personalizadas.html',
  styleUrl: './directivas-personalizadas.scss',
})
export class DirectivasPersonalizadasComponent {
  // ── ResaltarDirective demo ─────────────────────────────────────
  colorFondoResaltar = signal('rgba(245, 158, 11, 0.15)');
  colorBordeResaltar = signal('#f59e0b');
  log                = signal<string[]>([]);

  addLog(msg: string): void {
    this.log.update(l => [msg, ...l].slice(0, 6));
  }

  // ── ParpadearDirective demo ────────────────────────────────────
  mostrarParpadeo = signal(true);
  velocidadMs     = signal(600);

  // ── Código de referencia ───────────────────────────────────────
  readonly codeDirective = `// resaltar.directive.ts
import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appResaltar]',   // ← se usa como atributo HTML
  standalone: true,
})
export class ResaltarDirective implements OnInit {
  // @Input con el nombre del selector → recibe el valor directamente
  @Input('appResaltar') colorFondo = 'rgba(245,158,11,0.15)';
  @Input() colorBorde = '#f59e0b';

  constructor(private el: ElementRef<HTMLElement>) {}  // ← acceso al elemento

  ngOnInit(): void {
    this.el.nativeElement.style.transition = 'background 0.2s ease';
  }

  @HostListener('mouseenter')   // ← escucha evento del elemento HOST
  onMouseEnter(): void {
    this.el.nativeElement.style.backgroundColor = this.colorFondo;
    this.el.nativeElement.style.border = '1px solid ' + this.colorBorde;
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.nativeElement.style.backgroundColor = '';
    this.el.nativeElement.style.border = '';
  }
}`;

  readonly codeUsage = `<!-- Uso en template: igual que un atributo HTML normal -->

<!-- Valor por defecto (amarillo) -->
<div appResaltar>
  Pasa el cursor para resaltar
</div>

<!-- Valor personalizado en el selector -->
<div [appResaltar]="'rgba(16,185,129,0.15)'" [colorBorde]="'#10b981'">
  Resaltado verde
</div>

<!-- @Input adicional -->
<div appResaltar [colorBorde]="'#818cf8'">
  Resaltado con borde púrpura
</div>

<!-- ── Importar en el componente que lo usa ─────── -->
@Component({
  imports: [ResaltarDirective],  // ← igual que un componente standalone
  ...
})`;

  readonly codeParpadear = `// parpadear.directive.ts
import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appParpadear]',
  standalone: true,
})
export class ParpadearDirective implements OnInit, OnDestroy {
  @Input() velocidad = 600;  // ms entre parpadeos
  private intervalo: ReturnType<typeof setInterval> | null = null;

  constructor(private el: ElementRef<HTMLElement>) {}

  ngOnInit(): void {
    this.el.nativeElement.style.transition = 'opacity 0.2s ease';
    this.intervalo = setInterval(() => {
      const op = this.el.nativeElement.style.opacity;
      this.el.nativeElement.style.opacity = op === '0' ? '1' : '0';
    }, this.velocidad);
  }

  ngOnDestroy(): void {
    if (this.intervalo) clearInterval(this.intervalo);  // ← limpiar siempre
  }
}`;
}
