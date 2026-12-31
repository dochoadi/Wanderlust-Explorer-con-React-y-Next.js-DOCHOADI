# Registro de errores

## Errores que hemos tenido

Plantilla para cada error (el asistente la rellena; tú revisas que la entiendes):

> ### E-01 · Título corto · fecha · fase
> - **Qué vi:** mensaje o comportamiento
> - **Por qué pasaba:** la causa, en sencillo
> - **Cómo se arregló:** el cambio y el archivo
> - **Cómo sé que está arreglado:** la comprobación

### E-01 · Filtrar por "Ica" mostraba Costa Rica · 2026-12-31 · fase 4
- **Qué vi:** al elegir Ica (Perú) salían también experiencias de Costa Rica y South Africa.
- **Por qué pasaba:** se buscaba el texto en cualquier parte del destino, y "ica" está dentro de "Costa Rica".
- **Cómo se arregló:** si el texto es justo una ciudad o un país, se exige que coincida entero; si no, basta con que lo contenga (`src/lib/filterExperiences.ts`).
- **Cómo sé que está arreglado:** en Chromium, "Ica" deja 1 resultado y "rica" sigue encontrando Costa Rica.

### E-02 · El campo podía conservar el texto tras limpiar · 2026-12-31 · fase 4
- **Qué vi:** detectado al revisar el código: en Safari, "Limpiar filtros" podía vaciar la URL pero no el campo.
- **Por qué pasaba:** el campo no se toca mientras tiene el foco, y Safari no se lo quita al pulsar un botón.
- **Cómo se arregló:** el botón toma el foco al pulsarlo (`src/components/FilterBar.tsx`).
- **Cómo sé que está arreglado:** simulado en Chromium un clic que no quita el foco: el campo se vacía. Falta probarlo en un iPhone real.

### E-03 · Al filtrar desde abajo se veía el final de la lista · 2026-12-31 · fase 4
- **Qué vi:** con la página bajada, al elegir una categoría solo se veían los últimos resultados.
- **Por qué pasaba:** la lista se acortaba y el navegador se quedaba en el fondo de la página.
- **Cómo se arregló:** al filtrar, la página vuelve al principio de los resultados (`src/components/Explorer.tsx`).
- **Cómo sé que está arreglado:** en Chromium, bajando 6000 px y eligiendo Gastronomía, se ve la primera tarjeta.

### E-04 · La barra fija tapaba media pantalla en horizontal · 2026-12-31 · fase 4
- **Qué vi:** con el móvil tumbado, los filtros ocupaban 177 de 375 px.
- **Por qué pasaba:** la barra se quedaba fija sin mirar la altura de la pantalla.
- **Cómo se arregló:** solo se fija si la pantalla mide al menos 540 px de alto (`src/components/Explorer.tsx`).
- **Cómo sé que está arreglado:** en Chromium, a 667x375 se va al bajar, y a 375x667 ocupa menos de un tercio.

### E-05 · La barra fija podía tapar la tarjeta enfocada · 2026-12-31 · fase 4
- **Qué vi:** al retroceder con el teclado, el corazón enfocado quedaba detrás de la barra.
- **Por qué pasaba:** el navegador lleva el elemento al borde superior y no sabe que hay una barra encima.
- **Cómo se arregló:** `scroll-mt-48` reserva ese hueco (`src/components/ExperienceCard.tsx`).
- **Cómo sé que está arreglado:** en Chromium, 24 pasos hacia atrás con Mayús+Tab y ninguno queda tapado.

### E-06 · Aviso de Next.js al abrir una ficha · 2026-12-31 · fase 5
- **Qué vi:** en desarrollo, `params or searchParams accessed outside of <Suspense>`.
- **Por qué pasaba:** leer el ID de la URL es una espera, y Next.js quiere saber qué mostrar mientras tanto.
- **Cómo se arregló:** la lectura de `params` va en un componente dentro de `<Suspense>` (`src/app/experiences/[id]/page.tsx`).
- **Cómo sé que está arreglado:** la consola del navegador queda sin avisos al abrir `/experiences/40`.

### E-07 · El título de la pestaña volvía al general · 2026-12-31 · fase 5
- **Qué vi:** en desarrollo, al entrar en una experiencia la pestaña seguía diciendo "Wanderlust Explorer". En la versión compilada iba bien.
- **Por qué pasaba:** en desarrollo, Next.js repone su título un instante después de nuestro `useEffect`.
- **Cómo se arregló:** el `useEffect` vigila ese cambio con un `MutationObserver` y vuelve a poner el título; al salir deja de vigilar (`src/components/ExperienceDetail.tsx`). Antes probé `generateMetadata`, pero en la versión compilada dejaba el título viejo al volver.
- **Cómo sé que está arreglado:** 47 visitas en Chromium, con red rápida y lenta y en las dos versiones: título correcto al entrar y al volver.

## Errores previsibles y su solución

Probados con Next.js 16.5.3 en una app mínima, antes de empezar.

| Lo que verás | Por qué | Solución |
| --- | --- | --- |
| `The directory ... contains files that could conflict: README.md` | `create-next-app` no acepta una carpeta con archivos | Generar en `/tmp` y copiar aquí (fase 1) |
| En Codespaces la página se ve, pero los botones no responden. En la terminal: `Blocked cross-origin request` | Next.js bloquea en desarrollo los dominios que no conoce, y Codespaces usa `*.app.github.dev` | `allowedDevOrigins: ["*.app.github.dev"]` en `next.config.ts` (Claude reinicia el servidor) |
| `useSearchParams() ... outside of <Suspense>` al hacer `npm run build` | Al compilar todavía no existe una URL con filtros | Envolver el explorador en `<Suspense>` |
| `Invalid regular expression` al escribir `(` en el buscador | Los paréntesis tienen un significado especial en una regex | Escapar el texto antes de crear la regex |
| `hostname "..." is not configured under images` | `next/image` solo carga dominios autorizados | Añadir el dominio en `images.remotePatterns` |
| Los favoritos desaparecen al recargar | Viven en `useState`, que se borra al recargar | No es un error: el enunciado deja la persistencia fuera |
