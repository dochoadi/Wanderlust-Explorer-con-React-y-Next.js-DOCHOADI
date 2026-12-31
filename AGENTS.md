# Reglas del proyecto Wanderlust Explorer

Proyecto educativo. Quien lo entrega tiene que poder explicarlo, así que prima el código sencillo.

## Forma de trabajar

- Haz solo la fase que se te pide. No adelantes fases.
- Antes de programar, explica en 3-5 frases y en español sencillo qué vas a hacer y por qué.
- Al terminar: ejecuta las comprobaciones de la fase, añade una entrada en `docs/LOG.md` y explica el resultado en lenguaje coloquial.
- Si aparece un error, busca la causa, arréglalo y anótalo en `docs/ERRORES.md`.
- En `docs/LOG.md`, marca una casilla solo si la has comprobado, y escribe cómo.
- No hagas commit ni push hasta que se te pida.

## Stack

- Next.js (App Router), TypeScript, Tailwind. Se ejecuta en GitHub Codespaces.
- No instales más dependencias. Prohibido Redux, Zustand o similares, y `localStorage`.
- Textos de la interfaz en español. Código (nombres de variables y componentes) en inglés.
- Sin `any`. La interfaz `Experience` vive en `src/types/experience.ts` y se usa en todo el proyecto.

## Decisiones técnicas

1. **Filtros:** la URL es la única fuente de verdad (`search`, `category`, `destination`). No los dupliques en `useState`.
2. **Escribir en la URL:** `window.history.replaceState`, que Next.js sincroniza con `useSearchParams`.
3. **Suspense:** el componente que usa `useSearchParams` va dentro de `<Suspense>`; si no, `npm run build` falla.
4. **Regex:** escapa los caracteres especiales antes de `new RegExp(term, "i")`; si no, escribir `(` rompe la página.
5. **Categoría y destino:** se comparan sin distinguir mayúsculas. `destination=Croatia` debe encontrar `Dubrovnik, Croatia`.
6. **Favoritos:** un solo `useState<string[]>` en `FavoritesProvider`, montado en el layout raíz. Un layout de Next.js no puede pasar props a sus páginas, así que el hook `useFavorites` (Context nativo de React) los entrega a cada vista, y la vista los pasa a las tarjetas como props `isFavorite` y `onToggleFavorite`. `ExperienceCard` no llama al hook.
7. **Detalle:** `params` es una promesa: `const { id } = await params`. Si el ID no existe, `notFound()`.
8. **Navegación interna:** siempre `<Link>`, nunca `<a href>`.

