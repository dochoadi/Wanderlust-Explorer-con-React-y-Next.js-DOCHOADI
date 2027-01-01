# Verificación independiente de cada fase

Revisión hecha fuera del Codespace: se descarga el commit de GitHub en una copia limpia, se instala, se compila y se prueba en Chromium con la versión de producción. Solo figura lo que se ha comprobado.

| Fase | Commit | Instalación, lint y build | Navegador | Resultado |
| --- | --- | --- | --- | --- |
| 1 · Proyecto | `3c69a4f` | ✅ | No aplica | ✅ |
| 2 · Datos | `07d7c8a` | Solo `check.mjs` ✅ | No aplica | ✅ |
| 3 · Tarjetas y favoritos | `7d919e7` | ✅ y tipos ✅ | ✅ | ✅ |
| 4 · Búsqueda y filtros | `e516045` | ✅ y tipos ✅ | ✅ | ✅ |
| 5 · Resto de páginas | `3918335` | ✅ y tipos ✅ | ✅ | ✅ |
| 6 · Diseño y accesibilidad | `abcd5e8` | ✅ y tipos ✅ | ✅ | ✅ |
| 7 · Auditoría | `ad6e365` | ✅ y tipos ✅ | ✅ | ✅ |
| 8 · Resumen | `d6650ee`, `e8c0ee0` | Sin cambios de código | No aplica | ✅ |
| 9 · Fotos reales | `8664ddd` | ✅ y tipos ✅ | ✅ | ✅ |
| 10 · README de portada | `5be81f7` | ✅ y tipos ✅ | ✅ | ✅ |

## Fase 10 · README de portada

Comprobado en la página del repositorio en GitHub, no solo en el archivo.

| Prueba | Resultado |
| --- | --- |
| Imágenes del README | ✅ 14 cargadas, ninguna rota |
| Enlaces del índice y a otros archivos | ✅ Ninguno roto |
| GIF | ✅ 12 segundos: buscar "vela", marcar un corazón y abrir Favoritos |
| Los 3 ejemplos de "Pruébalo" | ✅ 2, 2 y 0 resultados, como dice el texto |
| `## Design References` | ✅ Título exacto y tres webs |
| Diagramas | ✅ Los 2 se leen enteros. Los botones de zoom de GitHub tapaban la última caja, y se arregló poniéndolos en vertical |

![Portada del README en GitHub](verificacion/fase10-readme.jpg)

![Diagramas del README en GitHub](verificacion/fase10-diagramas.jpg)

## Fase 9 · Fotos reales

| Prueba | Resultado |
| --- | --- |
| Fotos | ✅ 100 archivos distintos, 19 MB, ninguno de Picsum |
| Miradas una a una, con su título al lado | ✅ Encajan con el lugar o la actividad. Sin marcas de agua |
| Autor y licencia de las 100, comparados con Wikimedia | ✅ Coinciden |
| Crédito en las 100 fichas | ✅ |
| Explorador completo | ✅ 100 tarjetas, 0 fotos rotas, nada se carga de otra web |
| Favoritos y Perfil | ✅ 3 marcados, 3 en las dos páginas |
| Las cinco páginas a 375 px | ✅ Sin desbordes |
| Errores de JavaScript | ✅ Ninguno |

**Las menos precisas:** en la 2 no se ve ningún kayak; en la 9, ninguna tirolina; en la 15 hay camellos y no quads; en la 65 no se ve el monte Fuji. Muestran bien el lugar o el ambiente, así que se dejan.

![Explorador con las fotos reales](verificacion/fase9-explorar.jpg)

![Ficha con el crédito de la foto](verificacion/fase9-detalle.jpg)

## Fase 8 · Resumen

| Prueba | Resultado |
| --- | --- |
| Lo que cuenta `RESUMEN.md` coincide con el código | ✅ Leído entero y contrastado con `src/` |
| Archivos enlazados | ✅ Existen los 16 |
| 10 preguntas, cada una con su respuesta y su archivo | ✅ |
| `/experiences/999` responde 200 y lleva la marca `noindex` | ✅ |

Después de la revisión, las 10 respuestas se reescribieron en lenguaje coloquial (`e8c0ee0`).

## Fase 7 · Auditoría

### Los fallos importantes

Los tres se reprodujeron antes del arreglo, en `abcd5e8`, y se volvieron a probar después.

| Fallo | Antes | Después |
| --- | --- | --- |
| Texto enorme en el buscador (50.000 letras) | Pantalla de error en inglés | ✅ "No se encontraron resultados" |
| Enlace con 8.000 letras, en búsqueda y en destino | No se probó | ✅ Se recorta a 100 y la página funciona |
| Buscar `travesia` | 0 | ✅ 1, igual que `travesía` y `TRAVESÍA` |
| Destino `Medellin` | 0 | ✅ 1, igual que `Medellín` |
| Volver atrás con el cursor en el buscador | Campo vacío con 2 resultados de "vela" | ✅ Al salir del campo aparece "vela" |
| Lo mismo en el campo de destino | No se probó | ✅ Aparece "Croatia" |
| Escribir rápido y salir del campo enseguida | No se probó | ✅ No se pierden letras |

![Buscar travesia sin tilde encuentra la travesía en vela](verificacion/fase7-sin-tildes.jpg)

### Los 12 criterios, comprobados por separado

| # | Criterio | Resultado | Cómo se comprobó aquí |
| --- | --- | --- | --- |
| 1 | 5 páginas sin recargas | ✅ | Recorrido por las cinco: 0 recargas |
| 2 | Búsqueda por título con regex | ✅ | Código leído; mayúsculas, tildes y `(` probados |
| 3 | Filtros solos y combinados | ✅ | 7 combinaciones comparadas con un cálculo aparte |
| 4 | Filtros en la URL | ✅ | Fase 4: la URL cambia con cada filtro. Código sin cambios en la escritura |
| 5 | Inputs prerrellenados y resultados filtrados | ✅ | Las 7 combinaciones abiertas por URL |
| 6 | `useEffect` correcto | ✅ | Dos efectos con sus dependencias, lint sin avisos y 0 cambios en la ficha durante 2,5 s en reposo |
| 7 | Favoritos con `useState` y props | ✅ | Código leído; 3 marcados, 3 en Favoritos, 2 en Perfil al quitar uno |
| 8 | Custom hook con lógica | ✅ | `useFilters` lee la URL, filtra y escribe en ella |
| 9 | Componentes divididos | ✅ | Código leído; ningún archivo contiene toda la app |
| 10 | Tipos consistentes | ✅ | `tsc` sin errores, sin `any`, `Experience` definida una vez |
| 11 | Responsiva y coherente | ✅ | Fase 6, y las cinco páginas de nuevo a 375 px |
| 12 | Referencias de diseño en el README | ✅ | Tres webs con enlace e idea aplicada |

Errores de JavaScript: ninguno.

**Sin comprobar:** un móvil real, Safari y un lector de pantalla. Los dos límites conocidos están en [ERRORES.md](ERRORES.md#límites-conocidos).

## Fase 6 · Diseño responsivo y accesibilidad

Medido en las cinco páginas a 320, 375, 768 y 1280 px: 20 combinaciones.

| Prueba | Resultado |
| --- | --- |
| Scroll horizontal | ✅ Ninguno en las 20 |
| Enlaces, botones y campos de al menos 44 px | ✅ Todos |
| Un solo `h1` visible por página | ✅ En las 20 |
| Contraste del texto sobre su fondo | ✅ Mínimo 6,1 (se pide 4,5) |
| Imágenes sin texto alternativo | ✅ 0 |
| Campos y botones sin etiqueta | ✅ 0 |
| Recorrido con teclado: 20 pulsaciones de Tab en Explorar | ✅ Orden lógico y foco siempre visible |
| Marcar un favorito con Intro | ✅ |
| Sin resultados: mensaje exacto, sugerencia y botón | ✅ El botón vacía el campo y vuelven las 100 |
| La sugerencia es cierta: buscar `Rome` | ✅ 1 experiencia |
| Migas de pan en móvil | ✅ Una línea, separadas de la foto |
| Fases 4 y 5: enlace de ejemplo, Favoritos y Perfil | ✅ Siguen funcionando |

Errores de JavaScript: ninguno.

**Detalle en móvil, con las migas corregidas**
![Detalle en móvil con las migas de pan en una línea](verificacion/fase6-movil-detalle.jpg)

**Sin resultados, con sugerencia y botón**
![Mensaje sin resultados con sugerencia y botón Limpiar filtros](verificacion/fase6-sin-resultados.jpg)

**Tablet**
![Explorador en tablet con dos columnas](verificacion/fase6-tablet.jpg)

**Sin comprobar:** un móvil real y un lector de pantalla.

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

**Mejoras pedidas, corregidas en la fase 6 (`abcd5e8`):** en móvil, el título de las migas de pan salta de línea y queda pegado a la foto; y el mensaje de "No se encontraron resultados" deja la pantalla vacía, sin sugerir qué hacer.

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
