# Reglas del proyecto Wanderlust Explorer

Proyecto educativo. Quien lo entrega tiene que poder explicarlo, así que prima el código sencillo.

## Forma de trabajar

- Al empezar una fase, ejecuta `git pull --rebase --autostash`.
- Haz solo la fase que se te pide. No adelantes fases.
- Antes de programar, explica en 3-5 frases y en español sencillo qué vas a hacer y por qué.
- Al terminar: ejecuta las comprobaciones de la fase, añade una entrada en `docs/LOG.md` y explica el resultado en lenguaje coloquial.
- Si aparece un error, busca la causa, arréglalo y anótalo en `docs/ERRORES.md`.
- En `docs/LOG.md`, marca una casilla solo si la has comprobado, y escribe cómo.
- **Ejecuta tú todos los comandos.** La persona no usa la terminal: no le pidas que escriba nada en ella. Si algo solo puede hacerlo ella (iniciar sesión, mirar la pantalla), dile dónde hacer clic.

## Cierre de fase

Cuando el prompt diga "Cierra la fase", haz esto en orden y sin que te lo pidan:

1. Ejecuta las comprobaciones de la fase. Si alguna falla, arréglala y repite.
2. Actualiza `docs/LOG.md` (y `docs/ERRORES.md` si hubo errores).
3. Si `http://localhost:3000` no responde y ya existe `package.json`, arranca `npm run dev` en segundo plano y déjalo encendido. Si ya responde, no arranques otro.
4. Revisa `git status`: no subas `.env`, `node_modules` ni `.next`.
5. `git add -A`, commit con el mensaje indicado, `git pull --rebase` y `git push` a la rama actual. Nunca `--force`. Si el push falla, explica por qué; no lo des por hecho.
6. Termina con: qué se hizo en lenguaje coloquial, resultado de las comprobaciones, si el push llegó a GitHub y las pruebas que has hecho en el navegador. No dejes comprobaciones a la persona: hazlas tú. Si alguna no es posible, dilo y explica por qué.

Con alguna comprobación en rojo, no hagas commit: explica qué falla.

## Skills

- `frontend-design` (incluida en `.claude/skills/`): fases 3, 5 y 6. Estas reglas y las Design References mandan sobre ella.
- `code-review`: fases 4 y 7. `simplify`: fase 7. Vienen con Claude Code.
- Si una skill no está disponible, dilo, haz esa revisión a mano y continúa.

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

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
