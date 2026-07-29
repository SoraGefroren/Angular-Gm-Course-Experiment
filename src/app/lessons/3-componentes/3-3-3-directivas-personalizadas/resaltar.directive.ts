import { Directive, ElementRef, HostListener, Input, OnInit } from '@angular/core';

@Directive({
  selector: '[appResaltar]',
})
export class ResaltarDirective implements OnInit {
  @Input('appResaltar') colorFondo  = 'rgba(245, 158, 11, 0.15)';
  @Input() colorBorde = '#f59e0b';

  private readonly el: HTMLElement;

  constructor(ref: ElementRef<HTMLElement>) {
    this.el = ref.nativeElement;
  }

  ngOnInit(): void {
    this.el.style.transition = 'background 0.2s ease, border 0.2s ease, border-radius 0.2s ease';
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.el.style.backgroundColor = this.colorFondo;
    this.el.style.border          = `1px solid ${this.colorBorde}`;
    this.el.style.borderRadius    = '6px';
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.el.style.backgroundColor = '';
    this.el.style.border          = '';
    this.el.style.borderRadius    = '';
  }
}
