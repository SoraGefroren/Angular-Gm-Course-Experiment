import { Component, signal } from '@angular/core';

// ── Tipos del dominio del juego ────────────────────────────────
type Posicion = { x: number; y: number };
type EstadoJuego = 'menu' | 'jugando' | 'pausa' | 'gameOver';

interface Jugador {
  nombre: string;
  vidas: number;
  puntuacion: number;
  posicion: Posicion;
}

interface Enemigo extends Jugador {
  velocidad: number;
  danio: number;
}

@Component({
  selector: 'app-aliases-interfaces',
  templateUrl: './aliases-interfaces.html',
  styleUrl: './aliases-interfaces.scss',
})
export class AliasesInterfacesComponent {
  // ── Demo de type alias de unión ────────────────────────────────
  estadoJuego = signal<EstadoJuego>('menu');
  readonly estados: EstadoJuego[] = ['menu', 'jugando', 'pausa', 'gameOver'];

  // ── Demo de interface Jugador ──────────────────────────────────
  jugador = signal<Jugador>({
    nombre: 'Héroe',
    vidas: 3,
    puntuacion: 0,
    posicion: { x: 400, y: 500 },
  });

  // ── Demo de interface Enemigo (extends Jugador) ────────────────
  enemigos = signal<Enemigo[]>([
    { nombre: 'Alien-01', vidas: 1, puntuacion: 0, posicion: { x: 100, y: 80 }, velocidad: 2, danio: 10 },
    { nombre: 'Alien-02', vidas: 2, puntuacion: 0, posicion: { x: 200, y: 80 }, velocidad: 3, danio: 20 },
  ]);

  updateJugadorNombre(n: string): void {
    this.jugador.update(j => ({ ...j, nombre: n }));
  }
  updateJugadorVidas(v: number): void {
    this.jugador.update(j => ({ ...j, vidas: Math.max(0, v) }));
  }
  moverJugador(dx: number, dy: number): void {
    this.jugador.update(j => ({
      ...j,
      posicion: { x: Math.max(0, j.posicion.x + dx), y: Math.max(0, j.posicion.y + dy) },
    }));
  }

  readonly codeTypeAlias = `// Type Alias — para uniones, intersecciones y tipos complejos
type Posicion = { x: number; y: number };
type EstadoJuego = "menu" | "jugando" | "pausa" | "gameOver";

let pos: Posicion = { x: 100, y: 200 };
let estado: EstadoJuego = "jugando";
// estado = "corriendo";  // ❌ ERROR — no está en la unión

// Intersección: combina dos tipos
type Entidad = Posicion & { id: number; visible: boolean };`;

  readonly codeInterface = `// Interface — para describir la forma de un objeto
interface Jugador {
  nombre: string;
  vidas: number;
  puntuacion: number;
  posicion: Posicion;   // ← podemos anidar tipos
}

// Herencia de interfaces
interface Enemigo extends Jugador {
  velocidad: number;
  danio: number;
}

let jugador: Jugador = {
  nombre: "Héroe",
  vidas: 3,
  puntuacion: 0,
  posicion: { x: 400, y: 500 }
};`;
}
