# Wanderlust Explorer, contado con palabras sencillas

## Qué es

Es una web para curiosear viajes. Tiene 100 experiencias repartidas por el mundo, desde una travesía en vela en Croacia hasta un safari en Tanzania. Puedes buscarlas por título, filtrarlas por categoría o destino, ver la ficha de cada una y marcar con un corazón las que te gustan. Lo que buscas queda escrito en la dirección de la página, así que puedes copiar el enlace y otra persona verá lo mismo que tú.

## Un paseo por las páginas

- **Inicio** (`/`): la portada. Un título grande, una frase, un botón que lleva al explorador y tres fotos de experiencias (en el móvil, una).
- **Explorar** (`/experiences`): el catálogo. Arriba están el buscador, las categorías y el destino, que se quedan a la vista al bajar. Debajo, cuántas experiencias hay y sus tarjetas. Si no hay ninguna, sale "No se encontraron resultados", con una sugerencia y un botón para limpiar los filtros.
- **Detalle** (`/experiences/1`, `/experiences/2`...): la ficha completa de una experiencia, con su corazón y un camino para volver ("Inicio / Explorar").
- **Favoritos** (`/favorites`): solo las que has marcado. Si no hay ninguna, te invita a explorar.
- **Perfil** (`/profile`): Lucía Romero, una usuaria inventada, y cuántas experiencias llevas guardadas.

Si escribes una dirección que no existe, sale una página que lo explica y te devuelve al explorador.

## Las piezas clave

| Pieza | Se parece a... | En esta app |
| --- | --- | --- |
| **Componente** | Una pieza de Lego: la haces una vez y la usas muchas | La tarjeta se escribe una vez y se pinta 100 veces ([ExperienceCard](../src/components/ExperienceCard.tsx)) |
| **Props** | Las instrucciones que le das a alguien: "pinta esta experiencia, y es favorita" | La tarjeta recibe `experience`, `isFavorite` y `onToggleFavorite` |
| **useState** | Una pizarra: cuando cambias lo que pone, la pantalla se actualiza. Al recargar, se borra | La lista de favoritos ([useFavorites](../src/hooks/useFavorites.tsx)) |
| **useEffect** | Un "cuando pase esto, haz aquello" | Al abrir una ficha, cambia el título de la pestaña ([ExperienceDetail](../src/components/ExperienceDetail.tsx)) |
| **Custom hook** | Una receta guardada: cualquiera la usa sin saberse los pasos | `useFilters` lee los filtros, busca y entrega los resultados ([useFilters](../src/hooks/useFilters.ts)) |
| **Query params** | Las notas al final de una dirección postal: "3.º izquierda, llamar al timbre" | Lo que va detrás de `?` en `/experiences?search=vela` |
| **Regex** | Un detector al que le describes lo que buscas | Encuentra "vela" en un título, con mayúsculas o sin ellas ([filterExperiences](../src/lib/filterExperiences.ts)) |
| **Context** | El wifi de una casa: se pone en un sitio y llega a todas las habitaciones, sin tirar cables | Lleva los favoritos a cualquier página |

## Qué pasa por dentro

### Al buscar "vela"

Esto ocurre con cada letra que escribes:

1. El buscador avisa de lo que has escrito, pero no lo guarda.
2. `useFilters` lo apunta en la dirección: `/experiences?search=vela`. La página no se recarga.
3. Next.js ve que la dirección ha cambiado y la app vuelve a leerla.
4. Se repasan las 100 experiencias y quedan las que cumplen los tres filtros a la vez: título, categoría y destino. Antes de comparar se quitan las tildes, así que "travesia" encuentra "Travesía".
5. Se pintan las 2 que tienen "vela" en el título.

Si abres un enlace que ya lleva los filtros, empieza en el paso 3. Por eso los campos salen rellenos.

### Al pulsar un corazón

1. El botón avisa: "han pulsado la experiencia 1". La tarjeta no apunta nada.
2. El aviso llega a `toggleFavorite`, en `useFavorites`.
3. Si el 1 no estaba en la lista, se añade; si estaba, se quita.
4. React vuelve a pintar con la lista nueva: el corazón se rellena o se vacía.

Favoritos y Perfil miran esa misma lista. Por eso siempre coinciden.

## Qué problemas hubo

Están todos en [ERRORES.md](ERRORES.md). Estos son los que más enseñan:

- **"Ica" encontraba Costa Rica** (E-01). Se buscaba el texto en cualquier parte, y "ica" está dentro de "Rica". Ahora, si escribes el nombre completo de una ciudad o un país, tiene que coincidir entero.
- **El título de la pestaña se borraba** (E-07). Mientras se programa, Next.js vuelve a poner su título justo después del nuestro. Ahora la ficha vigila ese cambio y lo corrige.
- **Un texto enorme rompía la página** (E-08). Con 50.000 letras, la regex no podía con ello. Ahora solo se usan las 100 primeras.
- **Sin tildes no salía nada** (E-09). Para el ordenador, "i" e "í" son letras distintas. Ahora se quitan las tildes antes de comparar.
- **El campo y los resultados no coincidían** (E-10). Al volver atrás con el cursor en el buscador, el campo se quedaba vacío. Ahora se pone al día al salir de él.

## Qué no hace, y por qué

- **No recuerda los favoritos al recargar.** Viven en `useState`, y el enunciado deja fuera guardarlos.
- **No tiene usuarios ni inicio de sesión.** Lucía es inventada: el enunciado pide un usuario simulado.
- **No permite reservar ni pagar.** Es un proyecto para practicar React y Next.js, y las experiencias también son inventadas.
- **Las fotos no corresponden a cada experiencia.** De momento son fotos al azar de Picsum.
- **No traduce los destinos.** Las ciudades y los países van en inglés: hay que escribir `Rome`, no `Roma`.
- **Desde la ficha, "Explorar" no recupera tu búsqueda.** Lleva al catálogo completo. El botón Atrás del navegador sí la conserva.

Falta probarla en un móvil real, en Safari y con un lector de pantalla.

## 10 preguntas que podría hacerte el instructor

**1. El enunciado pide pasar los favoritos como props. ¿Por qué usas Context?**
Uso los dos. La lista tiene que sobrevivir al cambiar de página, así que vive en el layout, que está por encima de todas. Pero en Next.js un layout no puede pasar props a sus páginas, y Context salva ese tramo. A partir de ahí van como props: el explorador los pasa a la cuadrícula, y la cuadrícula a cada tarjeta. La tarjeta no sabe que existe Context. Tampoco es una librería: viene con React.
*Dónde:* [useFavorites.tsx](../src/hooks/useFavorites.tsx), [layout.tsx](../src/app/layout.tsx), [ExperienceGrid.tsx](../src/components/ExperienceGrid.tsx)

**2. ¿Para qué sirve el `MutationObserver` del detalle?**
Es un vigilante que avisa cuando algo cambia en la página. Mi `useEffect` pone el título de la experiencia en la pestaña, pero mientras se programa Next.js vuelve a poner el general un instante después. El vigilante lo ve y repone el mío. Al salir de la ficha deja de vigilar y vuelve el título anterior. En la versión compilada el título ya salía bien sin él.
*Dónde:* [ExperienceDetail.tsx](../src/components/ExperienceDetail.tsx), y el error E-07

**3. ¿Por qué el buscador no guarda su texto en `useState`?**
Porque ese texto ya está en la dirección. Con dos copias, tarde o temprano una dice una cosa y la otra, otra. Con una sola, el enlace se puede compartir y los campos se rellenan solos. El campo muestra lo que tecleas por su cuenta, como cualquier campo de una web, y `useSyncedInput` lo pone al día si la dirección cambia por otro motivo, como al limpiar los filtros.
*Dónde:* [useFilters.ts](../src/hooks/useFilters.ts), [useSyncedInput.ts](../src/hooks/useSyncedInput.ts), [SearchBar.tsx](../src/components/SearchBar.tsx)

**4. ¿Qué hace tu custom hook principal?**
`useFilters` lee los tres filtros de la dirección, calcula los resultados y ofrece dos funciones: cambiar un filtro y limpiarlos todos. Así el explorador solo se ocupa de pintar.
*Dónde:* [useFilters.ts](../src/hooks/useFilters.ts)

**5. ¿Qué pasa si alguien busca un paréntesis?**
Nada malo. En una regex, `(` es una orden, y suelto daría error. Antes de crearla se le pone delante una barra invertida, que significa "esto es texto normal".
*Dónde:* `escapeRegExp`, en [filterExperiences.ts](../src/lib/filterExperiences.ts)

**6. ¿Cómo sabes que tus `useEffect` no entran en bucle?**
Cada uno se repite solo si cambia lo que pone entre corchetes: `[value]` en los campos y `[experience.title]` en la ficha. Además, ninguno cambia ese valor, así que no se llama a sí mismo.
*Dónde:* [useSyncedInput.ts](../src/hooks/useSyncedInput.ts), [ExperienceDetail.tsx](../src/components/ExperienceDetail.tsx)

**7. ¿Por qué se cambia de página sin recargar, y qué pasaría si se recargara?**
Porque los enlaces son `<Link>`, de Next.js, que cambia solo el contenido. Con un `<a>` normal se recargaría todo y se perderían los favoritos.
*Dónde:* [Navbar.tsx](../src/components/Navbar.tsx)

**8. ¿Por qué unas páginas son de servidor y otras de cliente?**
La portada es igual para todos, así que llega preparada desde el servidor. Favoritos y Perfil dependen de lo que has marcado, y eso solo lo sabe tu navegador: por eso empiezan con `"use client"`. La ficha mezcla los dos: el servidor busca la experiencia y un componente de cliente pone el corazón.
*Dónde:* [page.tsx de Inicio](../src/app/page.tsx), [page.tsx de Favoritos](../src/app/favorites/page.tsx), [page.tsx de la ficha](../src/app/experiences/%5Bid%5D/page.tsx)

**9. ¿Para qué sirve la interface `Experience`?**
Es un formulario con casillas obligatorias. Si a una experiencia le falta el precio, o el precio no es un número, TypeScript avisa antes de publicar la web. Está definida una sola vez y la usa todo el proyecto.
*Dónde:* [experience.ts](../src/types/experience.ts)

**10. ¿Qué pasa si abro `/experiences/999`?**
No hay ninguna experiencia con ese número, así que se llama a `notFound()` y sale "No encontramos esta página". Por dentro la respuesta lleva el código 200 y no 404, porque la página ya había empezado a enviarse. Next.js añade una marca para que los buscadores no la guarden.
*Dónde:* [page.tsx de la ficha](../src/app/experiences/%5Bid%5D/page.tsx), [not-found.tsx](../src/app/not-found.tsx)
