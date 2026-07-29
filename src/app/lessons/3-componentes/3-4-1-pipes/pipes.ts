import { Component, signal } from '@angular/core';
import {
  UpperCasePipe, LowerCasePipe, TitleCasePipe,
  DecimalPipe, CurrencyPipe, DatePipe,
  SlicePipe, JsonPipe,
} from '@angular/common';
import { TiempoJuegoPipe } from './tiempo-juego.pipe';

@Component({
  selector: 'app-pipes',
  imports: [
    UpperCasePipe, LowerCasePipe, TitleCasePipe,
    DecimalPipe, CurrencyPipe, DatePipe,
    SlicePipe, JsonPipe,
    TiempoJuegoPipe,
  ],
  templateUrl: './pipes.html',
  styleUrl: './pipes.scss',
})
export class PipesComponent {
  // ── String pipes ───────────────────────────────────────────────
  nombre = signal('mario alonso');
  desc   = signal('un héroe legendario del reino de angular que derrotó al dragón');

  // ── Number pipes ───────────────────────────────────────────────
  puntuacion    = signal(1234567);
  precio        = signal(1499.9);

  // ── Date pipe ──────────────────────────────────────────────────
  readonly fechaScore = new Date('2026-07-22T16:45:00');

  // ── Custom pipe (TiempoJuegoPipe) ──────────────────────────────
  tiempoSegundos = signal(125);
  readonly objetoEstado = { nivel: 5, vidas: 3, escudo: true };

  // ── Código de referencia ───────────────────────────────────────
  readonly codeTiempoJuegoPipe = `import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tiempoJuego',     // ← nombre usado en el template con |
  standalone: true,
})
export class TiempoJuegoPipe implements PipeTransform {
  // Parámetros: valor | nombre:param1:param2
  transform(segundos: number, formato: 'corto' | 'largo' = 'corto'): string {
    const min = Math.floor(segundos / 60);
    const seg = segundos % 60;
    const mm  = String(min).padStart(2, '0');
    const ss  = String(seg).padStart(2, '0');
    return formato === 'largo' ? \`\${mm} min \${ss} seg\` : \`\${mm}:\${ss}\`;
  }
}`;

  readonly codePipeUsage = `<!-- ── Pipes integrados de texto ────────────────────── -->
{{ nombre | uppercase }}           <!-- "mario" → "MARIO" -->
{{ nombre | lowercase }}           <!-- "MARIO" → "mario" -->
{{ nombre | titlecase }}           <!-- "mario alonso" → "Mario Alonso" -->

<!-- ── Pipes numéricos ──────────────────────────────── -->
{{ puntuacion | number:'1.0-0' }}  <!-- 1234567 → "1,234,567" -->
{{ precio | currency:'MXN' }}      <!-- 1499.9 → "MX$1,499.90" -->
{{ precio | currency:'USD':'symbol':'1.2-2' }}  <!-- $1,499.90 -->

<!-- ── Date pipe ────────────────────────────────────── -->
{{ fecha | date:'dd/MM/yyyy' }}    <!-- "22/07/2026" -->
{{ fecha | date:'medium' }}        <!-- "Jul 22, 2026, 4:45:00 PM" -->

<!-- ── Slice / JSON ──────────────────────────────────── -->
{{ texto | slice:0:20 }}           <!-- Primeros 20 caracteres -->
{{ objeto | json }}                <!-- { "nivel": 5, "vidas": 3 } -->

<!-- ── Pipe personalizado ────────────────────────────── -->
{{ tiempoSegundos | tiempoJuego }}           <!-- "02:05" -->
{{ tiempoSegundos | tiempoJuego:'largo' }}   <!-- "02 min 05 seg" -->

<!-- ── Encadenamiento de pipes ───────────────────────── -->
{{ nombre | titlecase | slice:0:5 }}   <!-- "Mario" -->`;
}
