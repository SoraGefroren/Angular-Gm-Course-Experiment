import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-tipos-basicos',
  templateUrl: './tipos-basicos.html',
  styleUrl: './tipos-basicos.scss',
})
export class TiposBasicosComponent {
  // ── Playground de tipos ────────────────────────────────────────
  inputStr    = signal('Mario');
  inputNum    = signal(25);
  inputBool   = signal(true);
  inputAny    = signal<string | number | boolean>('hola');
  anyRaw      = 'hola';

  tipoDetectado = signal('string');
  errorMsg      = signal('');

  setAny(value: string): void {
    this.anyRaw = value;
    const n = Number(value);
    if (!isNaN(n) && value.trim() !== '') {
      this.inputAny.set(n);
      this.tipoDetectado.set('number');
    } else if (value === 'true' || value === 'false') {
      this.inputAny.set(value === 'true');
      this.tipoDetectado.set('boolean');
    } else {
      this.inputAny.set(value);
      this.tipoDetectado.set('string');
    }
  }

  // ── Arrays ─────────────────────────────────────────────────────
  nombres     = signal<string[]>(['Ana', 'Luis', 'María']);
  newNombre   = signal('');
  arrayError  = signal('');

  addNombre(): void {
    if (!this.newNombre().trim()) return;
    this.nombres.update(arr => [...arr, this.newNombre().trim()]);
    this.newNombre.set('');
    this.arrayError.set('');
  }

  tryAddNumber(): void {
    this.arrayError.set('❌ TypeScript Error: el array es string[]. No puedes añadir un number.');
    setTimeout(() => this.arrayError.set(''), 3000);
  }

  removeNombre(i: number): void {
    this.nombres.update(arr => arr.filter((_, idx) => idx !== i));
  }

  // ── Tuplas ─────────────────────────────────────────────────────
  coordenada  = signal<[number, number]>([100, 200]);
  jugadorTupla = signal<[string, number]>(['Mario', 3]);

  readonly codeTypes = `// ── TIPOS PRIMITIVOS ──────────────────────────────
let nombre: string  = "Mario";
let edad: number    = 25;
let activo: boolean = true;

// Inferencia: TypeScript deduce el tipo
let ciudad = "Madrid";  // string (inferido)
// ciudad = 100;        // ❌ Error — es string, no number

// ── ANY (evítalo) ──────────────────────────────────
let dato: any = "cualquier cosa";
dato = 42;    // ✅ sin error (pero pierde protección)

// ── VOID ───────────────────────────────────────────
function saludar(n: string): void {
  console.log(\`Hola, \${n}\`);  // no retorna nada
}`;

  readonly codeArrays = `// ── ARRAYS ────────────────────────────────────────
let nombres: string[]    = ["Ana", "Luis", "María"];
let puntos: number[]     = [100, 250, 75];
let enemigos: Array<string> = ["Alien", "Robot"];

nombres.push("Carlos"); // ✅
// nombres.push(42);    // ❌ Error: number no es string

// ── TUPLAS ─────────────────────────────────────────
let coord: [number, number] = [100, 200];  // [x, y]
let jugador: [string, number] = ["Mario", 3]; // [nombre, vidas]

let x   = coord[0];    // TypeScript sabe: number
let nom = jugador[0];  // TypeScript sabe: string`;
}
