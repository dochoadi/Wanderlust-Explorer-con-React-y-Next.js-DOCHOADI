# Verificación independiente de cada fase

Revisión hecha fuera del Codespace: se descarga el commit de GitHub en una copia limpia, se instala, se compila y se prueba en Chromium con la versión de producción. Solo figura lo que se ha comprobado.

| Fase | Commit | Instalación, lint y build | Navegador | Resultado |
| --- | --- | --- | --- | --- |
| 1 · Proyecto | `3c69a4f` | ✅ | No aplica | ✅ |
| 2 · Datos | `07d7c8a` | Solo `check.mjs` ✅ | No aplica | ✅ |
| 3 · Tarjetas y favoritos | `7d919e7` | ✅ y tipos ✅ | ✅ | ✅ |
| 4 · Búsqueda y filtros | `e516045` | ✅ y tipos ✅ | ✅ | ✅ |
| 5 · Resto de páginas | `3918335` | ✅ y tipos ✅ | ✅ | ✅ |

## Fase 5 · Resto de páginas

Recorrido hecho solo con los enlaces de la app, como lo haría una persona.

| Prueba | Resultado |
| --- | --- |
| Inicio: título y botón que lleva a `/experiences` | ✅ Se abren las 100 tarjetas |
| Marcar 3 corazones y abrir Favoritos | ✅ 3 tarjetas |
| Perfil con 3 favoritos | ✅ "3 experiencias guardadas" |
| Abrir una tarjeta desde Favoritos | ✅ Ficha correcta: destino, título, descripción, categoría, valoración y precio |
| La ficha recuerda que es favorita | ✅ Corazón relleno |
| Título de la pestaña en la ficha (`useEffect`) | ✅ "Travesía en vela por las islas Elafiti \| Wanderlust Explorer" |
| Título al salir de la ficha | ✅ Vuelve a "Wanderlust Explorer" |
| Quitar el favorito desde la ficha | ✅ Perfil baja a 2 |
| Quitar todos desde Favoritos | ✅ Mensaje de lista vacía y botón a Explorar |
| Buscar "vela", abrir una ficha y volver atrás | ✅ Conserva la búsqueda y sus 2 resultados |
| Enlace activo de la Navbar | ✅ Correcto en las cinco páginas |
| Recargas completas durante el recorrido | ✅ 0 |
| Fichas 20, 50, 77 y 100 | ✅ Cada una con su título |
| `/experiences/999` y `/nada` | ✅ "No encontramos esta página" |
| Las cinco páginas a 375 px | ✅ Sin scroll horizontal |

Errores de JavaScript: ninguno. En el código no hay `<a href>` internos, `any` ni `localStorage`.

**Inicio**
![Portada con título grande, botón Explorar experiencias y tres fotos](verificacion/fase5-inicio.jpg)

**Detalle**
![Ficha de la travesía en vela con foto, descripción y precio](verificacion/fase5-detalle.jpg)

**Favoritos**
![Página de favoritos con tres tarjetas](verificacion/fase5-favoritos.jpg)

**Perfil**
![Perfil de Lucía Romero con 3 experiencias guardadas](verificacion/fase5-perfil.jpg)

**Móvil: inicio y detalle**
![Portada en móvil](verificacion/fase5-movil-home.jpg) ![Detalle en móvil](verificacion/fase5-movil-det.jpg)

**A mejorar en la fase 6:** en móvil, el título de las migas de pan salta de línea y queda pegado a la foto; y el mensaje de "No se encontraron resultados" deja la pantalla vacía, sin sugerir qué hacer.

## Fase 4 · Búsqueda y filtros

El resultado esperado se calculó directamente sobre `src/data/experiences.ts`, sin usar el código de filtrado de la app.

| Prueba | Esperado | Obtenido | URL |
| --- | --- | --- | --- |
| Abrir el enlace de ejemplo | 2, con los tres campos rellenos | ✅ 2, "vela", Aventura y "Croatia" | `?search=vela&category=adventure&destination=Croatia` |
| Limpiar filtros | 100 y campos vacíos | ✅ | sin parámetros |
| Teclear `VeLa` | 2, ignora mayúsculas | ✅ 2 | `?search=VeLa` |
| Solo categoría Gastronomía | 20 | ✅ 20 | `?category=food` |
| Solo destino Croatia | 5 | ✅ 5 | `?destination=Croatia` |
| Gastronomía + Japan | 1 | ✅ 1 | `?category=food&destination=Japan` |
| `VeLa` + Gastronomía | 0 y mensaje | ✅ "No se encontraron resultados" | `?search=VeLa&category=food` |
| Buscar `(` | 0, sin romperse | ✅ 0, sin errores | `?search=%28` |
| Buscar `.` | 0, no actúa como comodín | ✅ 0 | `?search=.` |
| Buscar `zzzz` | Mensaje de sin resultados | ✅ | `?search=zzzz` |
| Recargar con `?search=ruta` | 3 y campo relleno | ✅ 3, "ruta" | `?search=ruta` |
| Filtrar sin recargar la página | 0 recargas | ✅ 0 | |
| El favorito se conserva al filtrar | Sigue marcado | ✅ | |
| Móvil, 375 px | Sin scroll horizontal y barra de menos de un tercio | ✅ 22 % de la altura | |

Errores de JavaScript durante las pruebas: ninguno. Los 404 de Favoritos, Perfil y detalle son esperados hasta la fase 5.

**Enlace compartido, con los campos rellenos**
![Explorador filtrado por vela, Aventura y Croatia, con 2 experiencias](verificacion/fase4-enlace.jpg)

**Categoría y destino combinados**
![Explorador filtrado por Gastronomía y Japan, con 1 experiencia](verificacion/fase4-combinados.jpg)

**Sin resultados**
![Mensaje No se encontraron resultados al buscar zzzz](verificacion/fase4-sin-resultados.jpg)

**Móvil, con la barra fija al bajar**
![Vista móvil con el buscador y los filtros fijos arriba](verificacion/fase4-movil.jpg)

**Sin comprobar:** "Limpiar filtros" en Safari o en un iPhone real.

## Fase 3 · Tarjetas y favoritos

| Prueba | Resultado |
| --- | --- |
| Tarjetas en `/experiences` | ✅ 100 |
| El corazón se marca y se desmarca sin abrir el detalle | ✅ |
| Favoritos conservados al ir a Inicio y volver | ✅ |
| "Explorar" marcado como enlace activo | ✅ |
| Columnas a 375, 768 y 1280 px | ✅ 1, 2 y 4, sin scroll horizontal |

![Cuadrícula de tarjetas con dos favoritos marcados](verificacion/fase3-tarjetas.jpg)

Mejora pedida: la etiqueta y el corazón se perdían sobre fotos claras. Corregido en `8c3054f` con una sombra.

## Fase 2 · Datos

`node scripts/check.mjs` da `OK dataset`: 100 experiencias, 20 por categoría, sin ids ni títulos repetidos y con todos los campos válidos.

## Fase 1 · Proyecto

`npm ci`, `npm run lint` y `npm run build` terminan sin errores. `next.config.ts` autoriza Codespaces y picsum.photos. No hay archivos privados ni `node_modules` en el repositorio.
