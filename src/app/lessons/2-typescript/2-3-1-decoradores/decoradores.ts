import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-decoradores',
  templateUrl: './decoradores.html',
  styleUrl: './decoradores.scss',
})
export class DecoradoresComponent {
  selectorDemo   = signal('app-jugador');
  inputNombre    = signal('Mario');
  outputMsg      = signal('');

  anatomyCode = () => `@Component({
  selector:    '${this.selectorDemo()}',
  templateUrl: './jugador.html',
  styleUrl:    './jugador.scss',
})
export class JugadorComponent {
  nombre = '${this.inputNombre()}';
}`;

  onInputChange(val: string): void { this.inputNombre.set(val); }

  readonly codeComponent = `// @Component convierte una clase en componente Angular
@Component({
  selector:    'app-jugador',           // Etiqueta HTML personalizada
  templateUrl: './jugador.html',        // Template externo
  styleUrl:    './jugador.scss',        // Estilos encapsulados
})
export class JugadorComponent {
  nombre = 'Mario';
}`;

  readonly codeInjectable = `// @Injectable convierte una clase en servicio inyectable
@Injectable({
  providedIn: 'root'  // Singleton — una instancia para toda la app
})
export class GameService {
  private puntuacion = 0;
  sumar(p: number): void { this.puntuacion += p; }
}`;

  readonly codeInputOutput = `// @Input  — el padre pasa datos al hijo
// @Output — el hijo emite eventos al padre

import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({ selector: 'app-tarjeta' })
export class TarjetaComponent {
  @Input()  nombre!: string;              // recibe del padre
  @Output() seleccionado = new EventEmitter<string>();  // emite al padre

  onClic(): void {
    this.seleccionado.emit(this.nombre);  // dispara el evento
  }
}`;

  readonly codeModernInputOutput = `// Angular 17+ — forma con signals (moderna)
import { Component, input, output } from '@angular/core';

@Component({ selector: 'app-tarjeta' })
export class TarjetaComponent {
  nombre     = input.required<string>();    // @Input signal-based
  seleccionado = output<string>();          // @Output signal-based

  onClic(): void {
    this.seleccionado.emit(this.nombre());
  }
}`;
}
