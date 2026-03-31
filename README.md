# Taller RxJS — Búsqueda de perfil

Aplicación Angular (sin routing) que simula la búsqueda de un perfil en una red social. Consume la API pública [DummyJSON](https://dummyjson.com/) con `HttpClient` y operadores de RxJS (`switchMap`, `forkJoin`, `catchError`, `finalize`).

Incluye búsqueda por **username**, datos del usuario, publicaciones del usuario con comentarios y reacciones, y opción de listar usuarios cuando el campo de búsqueda va vacío.

## Requisitos

- Node.js LTS recomendado (compatible con Angular 19)
- npm

## Configuración

Clona el repositorio y en la raíz del proyecto instala dependencias:

```bash
npm install
```

No hay variables de entorno obligatorias: la URL base de la API está definida en el código (`https://dummyjson.com`).

## Ejecución en desarrollo

```bash
npm start
```

Equivale a `ng serve`. Abre `http://localhost:4200/`; la app recarga al cambiar el código.

## Compilación

```bash
npm run build
```

Genera la salida en `dist/taller-rxjs` (configuración por defecto del proyecto).

## Pruebas unitarias

```bash
npm test
```

Ejecuta Karma (si configuras y mantienes pruebas en el proyecto).

## Estructura relevante

- `src/app/app.component.*`: formulario de búsqueda, peticiones HTTP y estados (carga, error, no encontrado).
- `src/app/components/user-details/`: datos del usuario (entrada por `@Input`).
- `src/app/components/user-posts/`: posts con comentarios y reacciones (entrada por `@Input`).
- `src/app/models/`: interfaces TypeScript para usuario, post y comentario.

Estilos: Bootstrap 5 e iconos Bootstrap Icons en `src/styles.scss`.
