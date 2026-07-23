import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';

@Component({
  selector: 'app-modificadores',
  imports: [DecimalPipe],
  templateUrl: './modificadores.html',
  styleUrl: './modificadores.scss',
})
export class ModificadoresComponent {
  // ── Demo visual de modificadores ───────────────────────────────
  accessFrom = signal<'mismaClase' | 'claseHija' | 'externo'>('externo');

  readonly matrizAcceso = [
    { modificador: 'public',    mismaClase: true,  claseHija: true,  externo: true  },
    { modificador: 'protected', mismaClase: true,  claseHija: true,  externo: false },
    { modificador: 'private',   mismaClase: true,  claseHija: false, externo: false },
  ];

  puedeAcceder(modificador: string): boolean {
    const from = this.accessFrom();
    if (modificador === 'public')    return true;
    if (modificador === 'protected') return from === 'mismaClase' || from === 'claseHija';
    if (modificador === 'private')   return from === 'mismaClase';
    return false;
  }

  // ── Demo CuentaBancaria ────────────────────────────────────────
  saldo     = signal(1000);
  titular   = 'Ana';
  intentoSaldo = signal('');

  depositar(cantidad: number): void {
    if (cantidad > 0) this.saldo.update(s => s + cantidad);
  }
  retirar(cantidad: number): void {
    if (cantidad > 0 && cantidad <= this.saldo()) this.saldo.update(s => s - cantidad);
  }
  tryAccessPrivate(): void {
    this.intentoSaldo.set('❌ Error TypeScript: La propiedad "saldo" es private y no es accesible desde el exterior.');
    setTimeout(() => this.intentoSaldo.set(''), 4000);
  }

  readonly codeModificadores = `class CuentaBancaria {
  public  titular: string;          // ✅ desde cualquier lugar
  private saldo: number;            // 🔒 solo dentro de esta clase
  protected numeroCliente: string;  // 🔓 esta clase + clases hijas

  constructor(titular: string, saldoInicial: number) {
    this.titular       = titular;
    this.saldo         = saldoInicial;  // ✅ private, estamos dentro
    this.numeroCliente = "CL-001";
  }

  public getSaldo(): number {        // método público para leer saldo
    return this.saldo;               // ✅ accede a private, estamos dentro
  }

  public depositar(cantidad: number): void {
    if (cantidad > 0) this.saldo += cantidad;
  }
}

const cuenta = new CuentaBancaria("Ana", 1000);
console.log(cuenta.titular);       // ✅ public
console.log(cuenta.getSaldo());    // ✅ método público
// console.log(cuenta.saldo);      // ❌ ERROR: saldo es private`;

  readonly codeShorthand = `// Shorthand: declara y asigna en el constructor de una sola vez
class Nave {
  constructor(
    public  nombre: string,
    private velocidad: number,
    protected energia: number = 100,
  ) {
    // No necesitas escribir this.nombre = nombre; etc.
    // TypeScript lo hace automáticamente
  }
}

const nave = new Nave("X-Wing", 200);
console.log(nave.nombre);      // ✅ public
// nave.velocidad              // ❌ private`;
}
