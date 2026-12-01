# Our Story

Sitio personal de una sola página, creado con Astro y componentes React para el contador, la galería y el calendario de Adviento.

## Desarrollo

Requiere Node.js 22 y pnpm 12.

```sh
pnpm install
pnpm exec astro dev --port 4321
```

Abrir `http://localhost:4321/our-story/`.

```sh
pnpm test
pnpm build
```

El despliegue a GitHub Pages se ejecuta al enviar cambios a `main`.

## Contenido

- `src/content/photos.ts`: fotos de la galería.
- `src/content/letters.ts`: mini cartas.
- `src/content/timeline.ts`: recuerdos de la cronología.
- `src/content/songs.ts`: canciones y enlaces.
- `src/content/advent.ts`: 24 sorpresas del calendario de Adviento.

El calendario abre los días del 1 al 24 de diciembre de 2026 según la fecha de `America/Guatemala`. Los días anteriores siguen disponibles y las cartas abiertas se recuerdan en el almacenamiento local del navegador. Las fotos del calendario usan rutas relativas a `public/`.
