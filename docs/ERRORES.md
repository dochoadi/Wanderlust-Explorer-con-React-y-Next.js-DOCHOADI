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
- **Cómo se arregló:** el botón toma el foco al pulsarlo (`handleClear` en `src/components/Explorer.tsx`; hasta la fase 6 estaba en `FilterBar.tsx`).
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

### E-08 · Un texto larguísimo rompía la página · 2026-12-31 · fase 7
- **Qué vi:** al pegar 50.000 letras en el buscador salía una pantalla de error en inglés, y recargar no lo arreglaba.
- **Por qué pasaba:** el navegador no admite una regex tan grande, y el texto seguía en la URL.
- **Cómo se arregló:** `useFilters` recorta la búsqueda y el destino a 100 caracteres al leerlos de la URL, así que vale para el campo y para un enlace. Los campos llevan además `maxLength` (`src/hooks/useFilters.ts`).
- **Cómo sé que está arreglado:** en Chromium, un enlace con 12.000 letras, 50.000 pegadas en cada campo y una URL de 50.000 letras con la página abierta muestran "No se encontraron resultados". Un enlace directo de 50.000 letras no llega a la app: el servidor lo rechaza con un código 431.

### E-09 · Sin tildes no se encontraba nada · 2026-12-31 · fase 7
- **Qué vi:** "travesia" daba 0 resultados y "travesía", 1. Igual con "Medellin" y "Tromso".
- **Por qué pasaba:** para el ordenador, "i" e "í" son letras distintas.
- **Cómo se arregló:** `removeAccents` quita las tildes del texto buscado y del título antes de `new RegExp(término, "i").test(título)`, y hace lo mismo con el destino (`src/lib/filterExperiences.ts`).
- **Cómo sé que está arreglado:** `scripts/check.mjs` incluye "travesia" y "Medellin": fallaba antes del cambio y ahora da `OK filtros`.

### E-10 · Un campo podía mostrar algo distinto de lo filtrado · 2026-12-31 · fase 7
- **Qué vi:** con el cursor en el buscador, al volver atrás salían los 2 resultados de "vela" con el campo vacío, y así se quedaba.
- **Por qué pasaba:** el campo no se toca mientras tiene el foco, y nadie lo ponía al día después.
- **Cómo se arregló:** `useSyncedInput` copia el valor de la URL también al salir del campo (`blur`), y sirve para los dos campos (`src/hooks/useSyncedInput.ts`).
- **Cómo sé que está arreglado:** en Chromium, al salir del campo aparecen "vela" y "Croatia". Escribir rápido y salir enseguida no pierde letras.

### E-11 · Las primeras fotos cargaban tarde · 2026-12-31 · fase 7
- **Qué vi:** en desarrollo, Next.js avisaba de que la foto principal debía llevar `loading="eager"`.
- **Por qué pasaba:** todas las fotos esperaban a que el navegador calculara si estaban a la vista.
- **Cómo se arregló:** las cuatro primeras se cargan sin esperar (`src/components/ExperienceGrid.tsx`).
- **Cómo sé que está arreglado:** en Chromium hay 4 fotos con prioridad de 100 y el aviso ya no sale.

### E-12 · El formato del rating estaba repetido · 2026-12-31 · fase 7
- **Qué vi:** la misma operación para mostrar "4,9" en la tarjeta y en el detalle.
- **Por qué pasaba:** se copió al crear el detalle.
- **Cómo se arregló:** las dos usan `formatRating` (`src/lib/formatRating.ts`).
- **Cómo sé que está arreglado:** la tarjeta y la ficha siguen mostrando "4,9" en Chromium.

### E-13 · Iconos de la plantilla sin usar · 2026-12-31 · fase 7
- **Qué vi:** cinco archivos `.svg` en `public/` que nadie usaba.
- **Por qué pasaba:** los trae `create-next-app`.
- **Cómo se arregló:** borrados.
- **Cómo sé que está arreglado:** ningún archivo de `src/` los nombra y `npm run build` termina bien.

### E-14 · La documentación señalaba un archivo equivocado · 2026-12-31 · fase 7
- **Qué vi:** E-02 decía que el arreglo estaba en `FilterBar.tsx`.
- **Por qué pasaba:** en la fase 6 se movió a `Explorer.tsx` y no se actualizó.
- **Cómo se arregló:** corregido en E-02.
- **Cómo sé que está arreglado:** `handleClear` está en `src/components/Explorer.tsx`.

### E-15 · Wikimedia Commons rechazaba las peticiones · 2027-01-01 · fase 9
- **Qué vi:** al buscar y bajar fotos, respuestas `429` y "too busy".
- **Por qué pasaba:** es un servicio gratuito y compartido, y limita cuántas peticiones seguidas acepta.
- **Cómo se arregló:** una petición cada 6 segundos, y 3 minutos de pausa cuando pide parar. Las fotos se guardan en el proyecto, así que la app no depende de Commons.
- **Cómo sé que está arreglado:** se bajaron las 100 fotos, y en Chromium ninguna se carga desde fuera.

## Límites conocidos

Se conocen y se dejan así a propósito.

| Qué pasa | Por qué se deja así |
| --- | --- |
| Si buscas "vela", abres una ficha y pulsas "Explorar" en las migas de pan, vuelven las 100 experiencias | "Explorar" lleva siempre al explorador completo, igual que en la Navbar. Para recuperar la búsqueda está el botón Atrás del navegador, que sí la conserva |
| Safari podría dar error si se escribe muy deprisa durante mucho rato, porque limita cuántas veces seguidas se puede cambiar la URL | No se ha podido comprobar sin Safari. Evitarlo obliga a esperar un momento antes de escribir en la URL, y eso complica el código por un caso poco probable |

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
