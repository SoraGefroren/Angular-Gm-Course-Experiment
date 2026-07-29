import { Directive, ElementRef, Input, OnInit, OnDestroy } from '@angular/core';

@Directive({
  selector: '[appParpadear]',
})
export class ParpadearDirective implements OnInit, OnDestroy {
  @Input() velocidad = 600; // ms entre parpadeos

  private readonly el: HTMLElement;
  private intervalo: ReturnType<typeof setInterval> | null = null;

  constructor(ref: ElementRef<HTMLElement>) {
    this.el = ref.nativeElement;
  }

  ngOnInit(): void {
    this.el.style.transition = `opacity ${this.velocidad * 0.4}ms ease`;
    this.intervalo = setInterval(() => {
      this.el.style.opacity = this.el.style.opacity === '0' ? '1' : '0';
    }, this.velocidad);
  }

  ngOnDestroy(): void {
    if (this.intervalo !== null) {
      clearInterval(this.intervalo);
    }
  }
}
