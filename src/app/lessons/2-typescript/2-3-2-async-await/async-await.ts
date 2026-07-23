import { Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';

interface DatosJuego { nivel: number; puntuacion: number }

@Component({
  selector: 'app-async-await',
  imports: [DecimalPipe],
  templateUrl: './async-await.html',
  styleUrl: './async-await.scss',
})
export class AsyncAwaitComponent {
  estado       = signal<'idle' | 'loading' | 'success' | 'error'>('idle');
  datosJuego   = signal<DatosJuego | null>(null);
  error        = signal('');
  log          = signal<string[]>([]);
  forzarError  = signal(false);

  private addLog(msg: string): void {
    this.log.update(l => [...l, msg]);
  }

  // Simula una promesa que tarda 1.5 segundos
  private cargarDatosPromise(): Promise<DatosJuego> {
    return new Promise((resolve, reject) => {
      this.addLog('Promise creada... esperando 1.5 segundos');
      setTimeout(() => {
        if (this.forzarError()) {
          reject(new Error('¡Error de red simulado!'));
        } else {
          resolve({ nivel: 5, puntuacion: 12500 });
        }
      }, 1500);
    });
  }

  async cargarDatos(): Promise<void> {
    this.estado.set('loading');
    this.datosJuego.set(null);
    this.error.set('');
    this.log.set([]);
    this.addLog('async iniciarJuego() comienza...');

    try {
      this.addLog('await cargarDatos() — espera la promesa...');
      const datos = await this.cargarDatosPromise();
      this.addLog(`✅ Promesa resuelta: nivel=${datos.nivel}, puntos=${datos.puntuacion}`);
      this.datosJuego.set(datos);
      this.estado.set('success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Error desconocido';
      this.addLog(`❌ catch: ${msg}`);
      this.error.set(msg);
      this.estado.set('error');
    } finally {
      this.addLog('finally: este bloque siempre se ejecuta');
    }
  }

  reset(): void {
    this.estado.set('idle');
    this.datosJuego.set(null);
    this.error.set('');
    this.log.set([]);
  }

  readonly codePromise = `// Forma antigua — callbacks anidados (difícil de leer)
cargarDatos()
  .then(datos => {
    console.log("Nivel:", datos.nivel);
    return guardarProgreso(datos);      // otra promesa
  })
  .then(() => console.log("Guardado"))
  .catch(err => console.error(err));`;

  readonly codeAsyncAwait = `// Forma moderna — async/await (más limpio y legible)
async function iniciarJuego(): Promise<void> {
  try {
    // await "pausa" la función hasta que la promesa se resuelva
    const datos = await cargarDatosDeServidor();  // espera...
    console.log("Nivel:", datos.nivel);           // aquí ya tiene el valor

    await guardarProgreso(datos);                 // otra operación async
    console.log("¡Juego iniciado!");

  } catch (error) {
    console.error("Error al cargar:", error);     // captura errores

  } finally {
    console.log("Esto siempre se ejecuta");       // limpieza final
  }
}

// En Angular, normalmente en un servicio:
async cargarPerfil(id: string): Promise<Perfil> {
  const res = await fetch(\`/api/perfil/\${id}\`);
  if (!res.ok) throw new Error("Perfil no encontrado");
  return await res.json();
}`;
}
