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
- `src/content/lantern.ts`: frases, fotos y recuerdos del farolillo interactivo.

El calendario abre los días del 1 al 24 de diciembre de 2026 según la fecha de `America/Guatemala`. Los días anteriores siguen disponibles y las cartas abiertas se recuerdan en el almacenamiento local del navegador. La galería y el Adviento comparten las URL de Cloudinary definidas en `src/content/cloudinary-images.json`.

El farolillo muestra una sorpresa aleatoria de `src/content/lantern.ts` y evita repetir la anterior. Permite dos revelaciones por día según la fecha de `America/Guatemala`; guarda el uso y el último recuerdo en el navegador. Usa recuerdos ya publicados y no incluye cartas futuras del Adviento.

## Migración de fotos a Cloudinary

El script `pnpm media:upload` sube las ocho fotos con identificadores estables en `our-story/` y genera `src/content/cloudinary-images.json` con sus URL optimizadas. Para usarlo, copia `.env.local.example` a `.env.local` y completa la API key y el API secret de Cloudinary. `.env.local` está ignorado por Git: nunca publiques esas credenciales ni las uses en código del navegador.

Los JPEG originales se conservaron localmente en `media-originals/photos/`, que también está ignorado por Git. `public/photos` ya no existe y el build no contiene esas imágenes. Conserva una copia de los originales fuera de este equipo si los necesitarás en el futuro.
