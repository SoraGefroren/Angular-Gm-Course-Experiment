# Angular-Gm-Course-Experiment

## Descripción del curso

Este curso recorre el desarrollo de una aplicación web interactiva con Angular, usando como hilo conductor la construcción de un videojuego web. El contenido avanza desde la instalación del entorno hasta la implementación completa del juego, incluyendo arquitectura, estado, programación reactiva, Canvas, colisiones y presentación final del proyecto.

## Contenido del curso

1. Introducción a Angular
	- Qué es Angular y alternativas del ecosistema frontend.
	- Instalación del entorno: Node.js, npm, Angular CLI y VS Code.
	- Creación del primer proyecto, estructura de carpetas y primer cambio en pantalla.
	- Conceptos base: componentes standalone, templates, data binding, servicios e inyección de dependencias.

2. Fundamentos de TypeScript para Angular
	- Tipos básicos, arrays, tuplas y tipado estático.
	- Type aliases e interfaces.
	- Programación orientada a objetos: clases, herencia y modificadores.
	- Decoradores, async/await y configuración de TypeScript.

3. Componentes y arquitectura de Angular
	- Ciclo de vida de componentes.
	- Comunicación entre componentes con @Input y @Output.
	- Uso de ViewChild y ContentChild.
	- Directivas estructurales y de atributo.
	- Pipes integrados y creación de pipes personalizados.

4. Programación reactiva
	- Observables en Angular y gestión de suscripciones.
	- Manejo de errores con RxJS.
	- Operadores esenciales: transformación, filtrado, combinación y utilidad.
	- Subjects (Subject, BehaviorSubject, ReplaySubject).
	- Signals en Angular para estado reactivo moderno.

5. Servicios, routing y gestión de estado
	- Creación de servicios y buenas prácticas de separación de lógica.
	- Inyección de dependencias con constructor e inject().
	- Configuración de rutas y navegación.
	- Lazy loading de componentes/rutas.
	- Estado global del juego con Signals.

6. Diseño de videojuegos web
	- Mecánicas principales adaptadas al navegador.
	- Estados del juego (menú, jugando, pausa, game over, victoria).
	- Flujo de juego y experiencia de usuario.
	- Arquitectura propuesta de componentes, servicios y modelos.

7. Canvas
	- Integración de Canvas en Angular.
	- Renderizado 2D y game loop.
	- Detección de colisiones con bounding boxes y algoritmos base.

8. Desarrollo del videojuego completo
	- Sistema de controles (teclado, mouse, touch).
	- Física y colisiones.
	- Implementación de pantallas: menú, gameplay, pausa y game over.

9. Proyecto final integrador
	- Definición de mecánicas propias.
	- Diseño de arquitectura del proyecto.
	- Plan de desarrollo por iteraciones.
	- Pulido final (récord en localStorage, partículas, presentación técnica).

## Comandos del curso (en orden)

### 1) Verificación del entorno

```bash
node --version
npm --version
```

### 2) Instalación de Angular CLI

```bash
npm install -g @angular/cli
ng version
```

### 3) Creación del primer proyecto

```bash
ng new mi-primer-proyecto
cd mi-primer-proyecto
ng serve
```

Nota:
- Recomendación, en angular.json, cambiar el puerto de desarrollo a 5200 u otro para evitar conflictos con otros proyectos.
```json
    ...
    "serve": {
        ...
        "options": {
            "port": 5200
        },
        ...
    }
    ...
```

### 4) Generación de piezas base con CLI

```bash
ng generate component nombre-componente
ng g c nombre-componente

ng generate service services/game
ng g s services/game

ng generate pipe pipes/tiempo-juego
ng g p pipes/tiempo-juego

ng generate directive directives/resaltar
ng g d directives/resaltar
```

### 5) Flujo de desarrollo diario

```bash
ng serve
```

### 6) Compilación y validación

```bash
ng build
ng test
```

### 7) Comandos opcionales durante el proyecto final

```bash
ng generate component pages/menu
ng generate component pages/game
ng generate component pages/game-over
ng generate service services/game-state
ng generate service services/input
ng generate service services/collision
```

## Nota de referencia rápida

- El servidor de desarrollo corre por defecto en http://localhost:4200.
- El comando principal de Angular CLI es ng.
- Durante el curso se trabajará con componentes standalone, routing, RxJS, Signals y Canvas como base del videojuego.
