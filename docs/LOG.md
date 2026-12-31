# Log del proyecto

## Diario

| Fecha | Fase | Qué se hizo | Cómo se comprobó | Commit |
| --- | --- | --- | --- | --- |
| 2026-12-31 | 0 · Preparación | Carpetas, Codespace, reglas, prompts y script de comprobación | Pasos delicados probados en una app mínima | `docs: preparar proyecto` |
| 2026-12-31 | 1 · Crear el proyecto | Esqueleto de Next.js 16.5.3 en la raíz, permisos para Codespaces y picsum.photos en `next.config.ts`, idioma, título y descripción en `layout.tsx` | `npm run lint`, `npm run build` y `npx tsc --noEmit` sin errores. `localhost:3000` responde 200 con `lang="es"` y el título correcto. Una petición simulada desde `*.app.github.dev` da 200 y desde otro dominio, 403. `git diff` vacío en README, PROMPTS, docs y scripts antes de esta entrada. Las fotos de picsum se probarán en la fase 3 | `chore: crear proyecto Next.js` |
| 2026-12-31 | 2 · Datos y tipos | `CATEGORIES`, `Category` y `Experience` en `src/types/experience.ts`, y 100 experiencias escritas una a una en `src/data/experiences.ts` | `node scripts/check.mjs` da `OK dataset`; `npx tsc --noEmit` y `npm run lint` sin errores. Con un script temporal: ids del 1 al 100 en orden, 48 países, rating entre 3.8 y 5, descripciones únicas de 2-3 frases, URL de imagen correcta y dos de Adventure en Croatia con "vela". No se ha mirado cada foto: son aleatorias de picsum | `feat: añadir dataset y tipos` |

## Qué debes hacer (imágenes 1 y 2)

Marca `[x]` solo lo comprobado, y añade al final de la línea cómo se comprobó.

### Setup y dataset
- [x] Proyecto creado con `create-next-app` (TypeScript, Tailwind, App Router) — `package.json`, `tsconfig.json` y `src/app/` existen, y `npm run build` termina sin errores
- [x] 100 experiencias en `src/data/experiences.ts` — `node scripts/check.mjs` da `OK dataset`
- [ ] `interface Experience` definida y usada en todo el proyecto
- [x] Sección `## Design References` en el README con 2-3 UIs reales — leída en `README.md`: Airbnb Experiences, GetYourGuide y Viator, con enlace e idea de cada una

### Páginas y enrutamiento
- [ ] Home `/` con hero y botón a `/experiences`
- [ ] Explorador `/experiences` con las 100 tarjetas en cuadrícula
- [ ] Detalle `/experiences/[id]` lee el ID de la URL y muestra todo
- [ ] Favoritos `/favorites` muestra solo los marcados
- [ ] Perfil `/profile` con usuario simulado y contador de favoritos

### Búsqueda y filtros
- [ ] Barra de búsqueda por título
- [ ] Regex case-insensitive
- [ ] Filtro de categoría con las cinco categorías
- [ ] Filtro de destino por ciudad o país
- [ ] Filtros y búsqueda en la URL con `useSearchParams` y `usePathname`
- [ ] Los inputs se prerrellenan al cargar una URL con filtros

### Favoritos
- [ ] Corazón (toggle) en cada tarjeta
- [ ] IDs favoritos en un `useState` compartido, pasados como props
- [ ] El corazón muestra si es favorito o no

### Componentes y hooks
- [ ] `ExperienceCard`, `SearchBar`, `FilterBar` y `Navbar`
- [ ] `useEffect` en al menos un componente
- [ ] Al menos un custom hook con la lógica de filtrado

### UI y calidad
- [ ] Responsiva (móvil y escritorio)
- [ ] Mensaje "No se encontraron resultados"
- [ ] Navbar en todas las páginas, con enlace activo mediante `usePathname`
- [ ] Sin librerías externas de estado

## Qué se evalúa (imagen 3)

Se rellena en la fase 7. Estado: ✅ cumple, ❌ no cumple.

| # | Criterio | Estado | Prueba | Archivo |
| --- | --- | --- | --- | --- |
| 1 | 5 páginas o más, sin recargas completas entre rutas | | | |
| 2 | La búsqueda filtra por título con regex | | | |
| 3 | Categoría y destino funcionan solos y combinados con la búsqueda | | | |
| 4 | Filtros y búsqueda se reflejan en la URL | | | |
| 5 | Con query params, inputs prerrellenados y resultados ya filtrados | | | |
| 6 | `useEffect` con dependencias correctas, sin bucles | | | |
| 7 | `useState` gestiona favoritos y se pasa como props | | | |
| 8 | Un custom hook con lógica significativa | | | |
| 9 | Componentes divididos de forma lógica | | | |
| 10 | Tipos e interfaces consistentes | | | |
| 11 | Responsiva y coherente entre páginas | | | |
| 12 | Referencias de diseño en el README | | | |

## Entrega

- [ ] Todo commiteado y subido a GitHub
- [ ] URL del repositorio compartida con el instructor
- [ ] (Opcional) App desplegada y URL en la descripción del repositorio
