import { Component, signal } from '@angular/core';

// ── Clases del dominio del juego ───────────────────────────────
class Entidad {
  nombre: string;
  x: number;
  y: number;

  constructor(nombre: string, x: number, y: number) {
    this.nombre = nombre;
    this.x = x;
    this.y = y;
  }

  mover(dx: number, dy: number): string {
    this.x += dx;
    this.y += dy;
    return `${this.nombre} se movió a (${this.x}, ${this.y})`;
  }
}

class Jugador extends Entidad {
  vidas: number;
  puntuacion: number;

  constructor(nombre: string) {
    super(nombre, 400, 500);
    this.vidas = 3;
    this.puntuacion = 0;
  }

  disparar(): string {
    return `💥 ${this.nombre} disparó!`;
  }

  sumarPuntos(p: number): void {
    this.puntuacion += p;
  }
}

class Enemigo extends Entidad {
  velocidad: number;

  constructor(nombre: string, x: number, y: number, velocidad: number) {
    super(nombre, x, y);
    this.velocidad = velocidad;
  }

  atacar(): string {
    return `👾 ${this.nombre} atacó con velocidad ${this.velocidad}!`;
  }
}

@Component({
  selector: 'app-clases-herencia',
  templateUrl: './clases-herencia.html',
  styleUrl: './clases-herencia.scss',
})
export class ClasesHerenciaComponent {
  jugador  = signal(new Jugador('Héroe'));
  enemigos = signal([
    new Enemigo('Alien-A', 100, 80, 2),
    new Enemigo('Alien-B', 250, 80, 3),
  ]);
  log = signal<string[]>([]);

  private addLog(msg: string): void {
    this.log.update(l => [msg, ...l].slice(0, 10));
  }

  moverJugador(dx: number, dy: number): void {
    // We need a fresh reference to trigger signal update
    const j = this.jugador();
    const msg = j.mover(dx, dy);
    this.jugador.set(Object.assign(Object.create(Object.getPrototypeOf(j)), j));
    this.addLog(msg);
  }

  disparar(): void {
    const msg = this.jugador().disparar();
    this.jugador().sumarPuntos(50);
    this.jugador.set(Object.assign(Object.create(Object.getPrototypeOf(this.jugador())), this.jugador()));
    this.addLog(msg);
  }

  moverEnemigo(idx: number): void {
    const enemies = [...this.enemigos()];
    const e = enemies[idx];
    const msg = e.mover(0, e.velocidad);
    enemies[idx] = Object.assign(Object.create(Object.getPrototypeOf(e)), e);
    this.enemigos.set(enemies);
    this.addLog(msg);
  }

  atacarEnemigo(idx: number): void {
    const msg = this.enemigos()[idx].atacar();
    this.addLog(msg);
  }

  clearLog(): void { this.log.set([]); }

  readonly codeClases = `class Entidad {
  nombre: string;
  x: number;
  y: number;

  constructor(nombre: string, x: number, y: number) {
    this.nombre = nombre;
    this.x = x;
    this.y = y;
  }

  mover(dx: number, dy: number): void {
    this.x += dx;
    this.y += dy;
  }
}

// Jugador HEREDA de Entidad
class Jugador extends Entidad {
  vidas = 3;
  puntuacion = 0;

  constructor(nombre: string) {
    super(nombre, 400, 500);  // ← llama al constructor padre
  }

  disparar(): void {
    console.log(\`\${this.nombre} disparó!\`);
  }
}

const jugador = new Jugador('Héroe');
jugador.mover(10, 0);    // método heredado de Entidad
jugador.disparar();      // método propio de Jugador`;
}
