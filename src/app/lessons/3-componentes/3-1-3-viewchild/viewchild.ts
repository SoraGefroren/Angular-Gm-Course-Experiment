import { Component, ViewChild, ElementRef, signal, AfterViewInit } from '@angular/core';

@Component({
  selector: 'app-viewchild',
  templateUrl: './viewchild.html',
  styleUrl: './viewchild.scss',
})
export class ViewChildComponent implements AfterViewInit {
  // ViewChild obtiene una referencia directa al elemento/componente del DOM
  @ViewChild('cajaTexto') cajaTexto!: ElementRef<HTMLInputElement>;
  @ViewChild('canvas2d')  canvas2d!: ElementRef<HTMLCanvasElement>;

  viewChildReady = signal(false);
  textoInput     = signal('');
  canvasMsg      = signal('');

  ngAfterViewInit(): void {
    // ngAfterViewInit: aquí ya están disponibles los ViewChild
    this.viewChildReady.set(true);
    this.dibujarCanvas('¡Hola, Canvas! 🎮');
  }

  enfocarInput(): void {
    // Acceso directo al elemento DOM nativo
    this.cajaTexto.nativeElement.focus();
    this.cajaTexto.nativeElement.select();
  }

  leerValor(): void {
    this.textoInput.set(this.cajaTexto.nativeElement.value);
  }

  dibujarCanvas(texto: string): void {
    const canvas = this.canvas2d.nativeElement;
    const ctx    = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Borde
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 1;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);

    // Texto
    ctx.font      = 'bold 18px monospace';
    ctx.fillStyle = '#fbbf24';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(texto, canvas.width / 2, canvas.height / 2);

    this.canvasMsg.set(texto);
  }

  readonly codeViewChild = `import { Component, ViewChild, ElementRef, AfterViewInit } from '@angular/core';

@Component({
  template: \`
    <!-- #cajaTexto es una "template reference variable" -->
    <input #cajaTexto type="text" placeholder="Escribe algo..." />
    <canvas #canvas2d width="300" height="100"></canvas>
  \`
})
export class MiComponente implements AfterViewInit {

  // ViewChild obtiene el ElementRef del elemento con #cajaTexto
  @ViewChild('cajaTexto') cajaTexto!: ElementRef<HTMLInputElement>;
  @ViewChild('canvas2d')  canvas!: ElementRef<HTMLCanvasElement>;

  // ⚠️ ViewChild no está disponible en ngOnInit
  // ✅ Está disponible en ngAfterViewInit
  ngAfterViewInit(): void {
    this.cajaTexto.nativeElement.focus();   // enfoca el input

    const ctx = this.canvas.nativeElement.getContext('2d');
    ctx?.fillText('¡Hola Canvas!', 100, 50);  // dibuja en el canvas
  }
}`;

  readonly codeUseCases = `// ViewChild también funciona para componentes hijos:
@ViewChild(TarjetaJugadorComponent) tarjeta!: TarjetaJugadorComponent;

ngAfterViewInit(): void {
  console.log(this.tarjeta.jugador());   // accede al estado del hijo
}

// ContentChild — para elementos en <ng-content> (proyección)
@ContentChild('icono') icono!: ElementRef;`;
}
