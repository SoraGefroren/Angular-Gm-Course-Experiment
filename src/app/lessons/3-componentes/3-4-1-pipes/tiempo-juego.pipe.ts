import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'tiempoJuego',
})
export class TiempoJuegoPipe implements PipeTransform {
  transform(segundos: number, formato: 'corto' | 'largo' = 'corto'): string {
    if (segundos < 0) return formato === 'largo' ? '00 min 00 seg' : '00:00';
    const min = Math.floor(segundos / 60);
    const seg = segundos % 60;
    const mm  = String(min).padStart(2, '0');
    const ss  = String(seg).padStart(2, '0');
    return formato === 'largo' ? `${mm} min ${ss} seg` : `${mm}:${ss}`;
  }
}
