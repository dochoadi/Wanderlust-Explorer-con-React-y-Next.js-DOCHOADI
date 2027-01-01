# Log del proyecto

## Diario

| Fecha | Fase | Qué se hizo | Cómo se comprobó | Commit |
| --- | --- | --- | --- | --- |
| 2026-12-31 | 0 · Preparación | Carpetas, Codespace, reglas, prompts y script de comprobación | Pasos delicados probados en una app mínima | `docs: preparar proyecto` |
| 2026-12-31 | 1 · Crear el proyecto | Esqueleto de Next.js 16.5.3 en la raíz, permisos para Codespaces y picsum.photos en `next.config.ts`, idioma, título y descripción en `layout.tsx` | `npm run lint`, `npm run build` y `npx tsc --noEmit` sin errores. `localhost:3000` responde 200 con `lang="es"` y el título correcto. Una petición simulada desde `*.app.github.dev` da 200 y desde otro dominio, 403. `git diff` vacío en README, PROMPTS, docs y scripts antes de esta entrada. Las fotos de picsum se probarán en la fase 3 | `chore: crear proyecto Next.js` |
| 2026-12-31 | 2 · Datos y tipos | `CATEGORIES`, `Category` y `Experience` en `src/types/experience.ts`, y 100 experiencias escritas una a una en `src/data/experiences.ts` | `node scripts/check.mjs` da `OK dataset`; `npx tsc --noEmit` y `npm run lint` sin errores. Con un script temporal: ids del 1 al 100 en orden, 48 países, rating entre 3.8 y 5, descripciones únicas de 2-3 frases, URL de imagen correcta y dos de Adventure en Croatia con "vela". No se ha mirado cada foto: son aleatorias de picsum | `feat: añadir dataset y tipos` |
| 2026-12-31 | 3 · Navbar, tarjetas y favoritos | `FavoritesProvider` y `useFavorites`, `Navbar`, `ExperienceCard`, `ExperienceGrid`, paleta propia (acento azul cobalto) y `/experiences` provisional con las 100 tarjetas | `npm run lint` y `npm run build` sin errores. En Chromium, con un script temporal: 100 tarjetas; 1, 2 y 4 columnas a 375, 768 y 1280 px sin scroll horizontal; el corazón se rellena y se vacía con ratón y se marca con teclado, no abre el detalle y se conserva al ir a Inicio y volver; enlace activo correcto en `/`, `/experiences` y `/experiences/1`. El detalle, Favoritos y Perfil dan 404 hasta la fase 5. Queda un aviso de rendimiento en desarrollo: Next.js sugiere `loading="eager"` en las primeras fotos | `feat: añadir navbar, tarjetas y favoritos` |
| 2026-12-31 | Arreglo | Sombra suave en la etiqueta de categoría y el corazón | Captura en Chromium: se distinguen sobre una foto de niebla. `npm run lint` y `npm run build` sin errores | `style: mejorar contraste en tarjetas` |
| 2026-12-31 | 4 · Búsqueda y filtros en la URL | `filterExperiences`, `useFilters`, `useSyncedInput`, `SearchBar`, `FilterBar` y `Explorer` dentro de `<Suspense>`. Revisión con `code-review`: cinco fallos corregidos (E-01 a E-05) | `node scripts/check.mjs` da `OK dataset` y `OK filtros`; `npm run lint`, `npx tsc --noEmit` y `npm run build` sin errores. En Chromium, 11 pruebas con un script temporal: enlace con filtros, filtros solos y combinados, `(` y otros símbolos, `zzzz`, limpiar, navegar y volver, móvil vertical y horizontal, y teclado. En la versión compilada solo aparecen los 404 de las páginas de la fase 5. Pendiente de comprobar a mano: "Limpiar filtros" en un iPhone real | `feat: añadir búsqueda y filtros en la URL` |
| 2026-12-31 | 5 · Resto de páginas | Portada, detalle, Favoritos, Perfil y página de no encontrado. Piezas comunes nuevas: `FavoriteButton` y `ButtonLink`. Dos errores corregidos (E-06 y E-07) | `npm run lint`, `npm run build` (100 fichas preparadas) y `node scripts/check.mjs` sin errores. En Chromium, en desarrollo y en la versión compilada: marcar 3 corazones, verlos en Favoritos y el 3 en Perfil, quitar uno desde el detalle y ver 2, sin recargar la página; título de la pestaña correcto al entrar y al volver; `/experiences/999` y `/nada` muestran la página en español; sin scroll horizontal y con un solo h1 a 375, 768 y 1280 px. Las 11 pruebas de la fase 4 siguen pasando. `/experiences/999` responde con código 200 y `noindex`, no 404: es lo documentado por Next.js cuando `notFound()` va dentro de `<Suspense>` | `feat: completar páginas` |
| 2026-12-31 | 6 · Diseño responsivo y accesibilidad | `PageLayout` y `PageTitle` unifican ancho, márgenes y títulos; mismos bordes en campos y categorías; zonas de toque de 44 px; migas de pan en una línea en móvil; sugerencia y botón cuando no hay resultados | En Chromium, con un script temporal, las cinco páginas más la de sin resultados y la de no encontrado a 320, 375, 768 y 1280 px: de 60 avisos a 0. Mide scroll horizontal, textos cortados, tamaño de botones, contraste (mínimo 6,1 sobre fondos lisos), foco con teclado, etiquetas, texto alternativo y un solo h1. Capturas de las cinco páginas revisadas a 375 y 1280 px, y de todas menos Favoritos a 768 px. Las pruebas de las fases 4 y 5 siguen pasando; `npm run lint`, `npm run build` y `node scripts/check.mjs` sin errores. Sin comprobar: un móvil real y un lector de pantalla | `style: mejorar diseño responsivo` |
| 2026-12-31 | 7 · Auditoría | Los 12 criterios revisados con prueba. Siete fallos corregidos (E-08 a E-14) y dos anotados como límites conocidos. Con `simplify`: `readFilter` en `useFilters`, y fotos del tamaño justo en la portada y las tarjetas | `node scripts/check.mjs` (con los casos "travesia" y "Medellin"), `npm run lint`, `npx tsc --noEmit` y `npm run build` sin errores. En Chromium, sobre la versión compilada: las pruebas de las fases 4, 5 y 6 y las de cada arreglo. En móvil la portada descarga 1 foto en lugar de 3. Pendiente de comprobar a mano: móvil real, Safari y lector de pantalla | `docs: auditar criterios de evaluación` |
| 2026-12-31 | 8 · Resumen | `docs/RESUMEN.md`: qué hace la app, páginas, piezas clave, qué pasa por dentro, problemas, límites y 10 preguntas del instructor | Escrito leyendo el código actual. Con un script: los 16 archivos enlazados existen, hay 10 preguntas con su archivo y 2 títulos con "vela". No quedaban `.gitkeep`. `npm run build` y `node scripts/check.mjs` sin errores | `docs: añadir resumen final` |
| 2027-01-01 | 9 · Fotos reales | 100 fotos de Wikimedia Commons en `public/images/experiences/` (19,3 MB), con `imageCredit` en los datos, el crédito bajo la foto de cada ficha y `docs/CREDITOS.md`. Ninguna sigue con Picsum, así que su dominio sale de `next.config.ts`. Un error anotado (E-15) | Las 100 miradas en hojas de contacto, recortadas como en la app: sin marcas de agua ni fotos repetidas. Licencias: 95 CC BY o CC BY-SA, 3 CC0 y 2 de dominio público. `node scripts/check.mjs`, `npm run lint`, `npx tsc --noEmit` y `npm run build` sin errores. En Chromium, a 1280 y 375 px: 100 tarjetas, 0 imágenes rotas, 0 de fuera del proyecto, sin scroll horizontal ni errores de consola; crédito visible en seis fichas. Algunas fotos muestran la actividad en otro lugar, como varias de comida o la tortuga de la 88 (Australia) | `feat: usar fotos reales con créditos` |
| 2027-01-01 | 10 · README de portada | `README.md` nuevo, 7 capturas y `demo.gif` (12 segundos, 0,3 MB) en `docs/images/` | Capturas hechas con Chromium sobre la app y abiertas una a una. Con un script: los enlaces de los `.md` existen, todas las imágenes tienen texto alternativo y `Design References` no ha cambiado. Los 2 diagramas se dibujan con Mermaid. Los 3 ejemplos de "Pruébalo" dan en Chromium el resultado que pone. `node scripts/check.mjs`, `npm run lint`, `npx tsc --noEmit` y `npm run build` sin errores | `docs: crear README de portada` |

## Qué debes hacer (imágenes 1 y 2)

Marca `[x]` solo lo comprobado, y añade al final de la línea cómo se comprobó.

### Setup y dataset
- [x] Proyecto creado con `create-next-app` (TypeScript, Tailwind, App Router) — `package.json`, `tsconfig.json` y `src/app/` existen, y `npm run build` termina sin errores
- [x] 100 experiencias en `src/data/experiences.ts` — `node scripts/check.mjs` da `OK dataset`
- [x] `interface Experience` definida y usada en todo el proyecto — la importan el dataset, el filtro, la tarjeta, la cuadrícula y el detalle; `npm run build` comprueba los tipos
- [x] Sección `## Design References` en el README con 2-3 UIs reales — leída en `README.md`: Airbnb Experiences, GetYourGuide y Viator, con enlace e idea de cada una

### Páginas y enrutamiento
- [x] Home `/` con hero y botón a `/experiences` — `src/app/page.tsx`; el botón abre el explorador en Chromium
- [x] Explorador `/experiences` con las 100 tarjetas en cuadrícula — contadas en Chromium: 100 tarjetas, de 1 a 4 columnas
- [x] Detalle `/experiences/[id]` lee el ID de la URL y muestra todo — `/experiences/40` muestra título, descripción, categoría, destino, precio, valoración y foto
- [x] Favoritos `/favorites` muestra solo los marcados — marcados 3, salen 3
- [x] Perfil `/profile` con usuario simulado y contador de favoritos — pone 3, y 2 al quitar uno

### Búsqueda y filtros
- [x] Barra de búsqueda por título — `src/components/SearchBar.tsx`; "VELA" filtra en Chromium
- [x] Regex case-insensitive — `src/lib/filterExperiences.ts`; `check.mjs` busca "VELA" y encuentra "vela"
- [x] Filtro de categoría con las cinco categorías — `src/components/FilterBar.tsx`; "Gastronomía" deja 20 en Chromium
- [x] Filtro de destino por ciudad o país — "Ica" deja 1 y "croatia" con Gastronomía deja 1, en Chromium
- [x] Filtros y búsqueda en la URL con `useSearchParams` y `usePathname` — `src/hooks/useFilters.ts`; la URL cambia con cada filtro en Chromium
- [x] Los inputs se prerrellenan al cargar una URL con filtros — abierto `?search=vela&category=adventure&destination=Croatia`: campos rellenos y 2 resultados

### Favoritos
- [x] Corazón (toggle) en cada tarjeta — 100 tarjetas con `ExperienceCard`; probado marcar y desmarcar en Chromium
- [x] IDs favoritos en un `useState` compartido, pasados como props — `src/hooks/useFavorites.tsx:14` → `src/components/Explorer.tsx` → `ExperienceGrid` → `ExperienceCard`
- [x] El corazón muestra si es favorito o no — relleno o contorno, y `aria-pressed` cambia; visto en captura

### Componentes y hooks
- [x] `ExperienceCard`, `SearchBar`, `FilterBar` y `Navbar` — los cuatro están en `src/components/` y se usan
- [x] `useEffect` en al menos un componente — `src/components/ExperienceDetail.tsx:34`, y también en `src/hooks/useSyncedInput.ts:10`, que usan `SearchBar` y `FilterBar`
- [x] Al menos un custom hook con la lógica de filtrado — `src/hooks/useFilters.ts`

### UI y calidad
- [x] Responsiva (móvil y escritorio) — medida a 320, 375, 768 y 1280 px en Chromium, sin scroll horizontal ni textos cortados
- [x] Mensaje "No se encontraron resultados" — buscado "zzzz" en Chromium
- [x] Navbar en todas las páginas, con enlace activo mediante `usePathname` — está en `src/app/layout.tsx`; visto en las capturas
- [x] Sin librerías externas de estado — `package.json:11`: solo `next`, `react` y `react-dom`; `grep` no encuentra Redux, Zustand ni `localStorage`

## Qué se evalúa (imagen 3)

Se rellena en la fase 7. Estado: ✅ cumple, ❌ no cumple.

| # | Criterio | Estado | Prueba | Archivo |
| --- | --- | --- | --- | --- |
| 1 | 5 páginas o más, sin recargas completas entre rutas | ✅ | Portada, Explorar, Detalle, Favoritos, Perfil y no encontrado. Recorrido en Chromium por las cinco primeras: 1 sola carga de documento. Sin `<a href>` internos (`grep`) | `src/app/`, `src/components/Navbar.tsx:13` |
| 2 | La búsqueda filtra por título con regex | ✅ | `new RegExp(..., "i")` con caracteres escapados. `check.mjs`: "VELA" encuentra "vela" y `(` no rompe nada. Ignora las tildes: "travesia" encuentra "Travesía" | `src/lib/filterExperiences.ts:36` y `:58` |
| 3 | Categoría y destino funcionan solos y combinados con la búsqueda | ✅ | 8 combinaciones en Chromium, comparadas título a título con un cálculo aparte | `src/lib/filterExperiences.ts:32` |
| 4 | Filtros y búsqueda se reflejan en la URL | ✅ | Escribir "taller", pulsar Cultura y escribir "Peru" deja `?search=taller&category=culture&destination=Peru` | `src/hooks/useFilters.ts:9` y `:34` |
| 5 | Con query params, inputs prerrellenados y resultados ya filtrados | ✅ | Las mismas 8 combinaciones abiertas por URL: campos rellenos y tarjetas correctas | `src/components/SearchBar.tsx:32`, `src/components/FilterBar.tsx:71` |
| 6 | `useEffect` con dependencias correctas, sin bucles | ✅ | Dos efectos, con `[value]` y `[experience.title]`; `npm run lint` no avisa. Contadas las escrituras en Chromium: no aumentan con la página quieta | `src/hooks/useSyncedInput.ts:10`, `src/components/ExperienceDetail.tsx:34` |
| 7 | `useState` gestiona favoritos y se pasa como props | ✅ | Marcados 3, salen 3; al quitar uno, 2. Un único `useState`, y la tarjeta los recibe como props | `src/hooks/useFavorites.tsx:14`, `src/components/ExperienceGrid.tsx:21` |
| 8 | Un custom hook con lógica significativa | ✅ | `useFilters` lee la URL, filtra y escribe en ella. Además, `useFavorites` y `useSyncedInput` | `src/hooks/useFilters.ts:8` |
| 9 | Componentes divididos de forma lógica | ✅ | 10 archivos en `src/components/`, leídos uno a uno; tarjeta, cuadrícula y corazón se reutilizan en varias páginas | `src/components/` |
| 10 | Tipos e interfaces consistentes | ✅ | `npx tsc --noEmit` sin errores; `grep` no encuentra `any`; `Experience` se define una sola vez | `src/types/experience.ts:12` |
| 11 | Responsiva y coherente entre páginas | ✅ | Medidas a 320, 375, 768 y 1280 px en Chromium: 0 avisos. Pendiente de comprobar a mano: un móvil real | `src/components/PageLayout.tsx:4` |
| 12 | Referencias de diseño en el README | ✅ | Airbnb Experiences, GetYourGuide y Viator, con enlace, lo mejor y cómo se aplica | `README.md:216` |

## Entrega

- [x] Todo commiteado y subido a GitHub — `git status` limpio y `main` igual que `origin/main`; portada abierta en GitHub con Chromium: 14 imágenes cargadas, 2 diagramas y 4 desplegables propios
- [ ] URL del repositorio compartida con el instructor
- [ ] (Opcional) App desplegada y URL en la descripción del repositorio
