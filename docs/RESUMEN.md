# Wanderlust Explorer, contado con palabras sencillas

## Qué es

Es una web para curiosear viajes. Tiene 100 experiencias repartidas por el mundo, desde una travesía en vela en Croacia hasta un safari en Tanzania. Puedes buscarlas por título, filtrarlas por categoría o destino, ver la ficha de cada una y marcar con un corazón las que te gustan. Lo que buscas queda escrito en la dirección de la página, así que puedes copiar el enlace y otra persona verá lo mismo que tú.

## Un paseo por las páginas

- **Inicio** (`/`): la portada. Un título grande, una frase, un botón que lleva al explorador y tres fotos de experiencias (en el móvil, una).
- **Explorar** (`/experiences`): el catálogo. Arriba están el buscador, las categorías y el destino, que se quedan a la vista al bajar. Debajo, cuántas experiencias hay y sus tarjetas. Si no hay ninguna, sale "No se encontraron resultados", con una sugerencia y un botón para limpiar los filtros.
- **Detalle** (`/experiences/1`, `/experiences/2`...): la ficha completa de una experiencia, con su corazón, el autor de la foto y un camino para volver ("Inicio / Explorar").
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

## De dónde salen las fotos

Las 100 vienen de Wikimedia Commons, el almacén de fotos de Wikipedia, y están guardadas en el proyecto. Casi todas llevan una licencia **Creative Commons**: es una nota que deja el autor y que dice "puedes usar mi foto gratis, pero di que es mía". Por eso debajo de la foto de cada ficha pone quién la hizo. No citarlo sería incumplir el trato. La lista completa está en [CREDITOS.md](CREDITOS.md).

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
- **Las fotos no son de las experiencias exactas.** Son fotos reales de Wikimedia Commons que muestran el lugar o la actividad. Algunas, como las de comida, se hicieron en otro sitio.
- **No traduce los destinos.** Las ciudades y los países van en inglés: hay que escribir `Rome`, no `Roma`.
- **Desde la ficha, "Explorar" no recupera tu búsqueda.** Lleva al catálogo completo. El botón Atrás del navegador sí la conserva.

Falta probarla en un móvil real, en Safari y con un lector de pantalla.

## 10 preguntas que podría hacerte el instructor

Las respuestas están escritas como las dirías hablando. Debajo de cada una está el archivo donde se ve, por si te piden enseñarlo.

**1. El enunciado pide pasar los favoritos como props. ¿Por qué usas Context?**
Uso las dos cosas. La lista de favoritos la necesitan varias páginas, así que la puse arriba del todo, en el layout. El problema es que en Next.js el layout no puede darles props a las páginas. Context es como el wifi: lo pones en un sitio y llega a todas las habitaciones. Una vez en la página, ya va todo por props, de la página a la cuadrícula y de la cuadrícula a la tarjeta. Y no es una librería aparte, viene con React.
*Dónde:* [useFavorites.tsx](../src/hooks/useFavorites.tsx), [layout.tsx](../src/app/layout.tsx), [ExperienceGrid.tsx](../src/components/ExperienceGrid.tsx)

**2. ¿Para qué sirve el `MutationObserver` del detalle?**
Es un vigilante. Cuando abres una experiencia, yo pongo su nombre en la pestaña del navegador. Pero mientras estás programando, Next.js llega un momento después y lo pisa con el título general. El vigilante se da cuenta y vuelve a poner el mío. Cuando sales de la ficha, se va a casa. En la web ya terminada funcionaba bien sin él; está para que también funcione mientras programas.
*Dónde:* [ExperienceDetail.tsx](../src/components/ExperienceDetail.tsx), y el error E-07

**3. ¿Por qué el buscador no guarda su texto en `useState`?**
Porque ya está guardado en la dirección de la página. Si lo guardo también en otro sitio, tengo dos notas con lo mismo, y un día una dirá "vela" y la otra "yoga". Con una sola no hay lío. Y me llevo un regalo: copias el enlace, se lo mandas a alguien y ve justo lo mismo que tú.
*Dónde:* [useFilters.ts](../src/hooks/useFilters.ts), [useSyncedInput.ts](../src/hooks/useSyncedInput.ts), [SearchBar.tsx](../src/components/SearchBar.tsx)

**4. ¿Qué hace tu custom hook principal?**
Se llama `useFilters` y es el que hace el trabajo sucio. Mira la dirección, saca qué estás buscando, repasa las 100 experiencias y me da las que encajan. También sabe cambiar un filtro o borrarlos todos. Así la página del explorador no se complica: pide los resultados y los pinta.
*Dónde:* [useFilters.ts](../src/hooks/useFilters.ts)

**5. ¿Qué pasa si alguien busca un paréntesis?**
Nada, sale "No se encontraron resultados" y ya está. Tiene truco: en una regex el paréntesis es una orden, no una letra, y si lo dejas suelto la página se rompe. Así que antes de buscar le pongo delante una barra invertida, que es como decirle "tranquilo, esto es solo un paréntesis".
*Dónde:* `escapeRegExp`, en [filterExperiences.ts](../src/lib/filterExperiences.ts)

**6. ¿Cómo sabes que tus `useEffect` no entran en bucle?**
Porque cada uno tiene puesto entre corchetes qué tiene que cambiar para que se active. El de los campos mira el texto del filtro, y el de la ficha, el título de la experiencia. Y ninguno de los dos cambia eso que mira. Es como una alarma que salta al abrir la puerta: si ella no abre la puerta, no puede saltar sola una y otra vez.
*Dónde:* [useSyncedInput.ts](../src/hooks/useSyncedInput.ts), [ExperienceDetail.tsx](../src/components/ExperienceDetail.tsx)

**7. ¿Por qué se cambia de página sin recargar, y qué pasaría si se recargara?**
Porque uso `<Link>`, que cambia solo lo de dentro y deja el resto como está. Es como cambiar de canal sin apagar la tele. Con un enlace normal, un `<a>`, la apagas y la enciendes cada vez: tarda más y se borran los favoritos, que solo viven en la memoria.
*Dónde:* [Navbar.tsx](../src/components/Navbar.tsx)

**8. ¿Por qué unas páginas son de servidor y otras de cliente?**
Es como un restaurante. La carta es igual para todo el mundo, así que ya está impresa: esa es la portada, que viene hecha del servidor. Tu comanda depende de lo que pidas tú: esos son Favoritos y Perfil, que se montan en tu navegador porque solo él sabe qué has marcado. La ficha tiene de las dos: el servidor busca la experiencia y tu navegador se encarga del corazón.
*Dónde:* [page.tsx de Inicio](../src/app/page.tsx), [page.tsx de Favoritos](../src/app/favorites/page.tsx), [page.tsx de la ficha](../src/app/experiences/%5Bid%5D/page.tsx)

**9. ¿Para qué sirve la interface `Experience`?**
Es un formulario con casillas obligatorias. Toda experiencia tiene que traer título, precio, destino y lo demás. Si me dejo el precio, o pongo "barato" en vez de un número, TypeScript me avisa antes de que nadie abra la web. Está escrito una sola vez y lo usa todo el proyecto.
*Dónde:* [experience.ts](../src/types/experience.ts)

**10. ¿Qué pasa si abro `/experiences/999`?**
Sale una página que dice "No encontramos esta página", con un botón para volver al explorador. Solo hay 100, así que la 999 no existe. Un detalle para quien mire por dentro: la respuesta lleva el código 200 en vez de 404. Es porque Next.js empieza a mandar la página antes de saber que no existe, y ya no puede cambiar el código. Para compensarlo, le pone una marca que dice a Google que no la guarde.
*Dónde:* [page.tsx de la ficha](../src/app/experiences/%5Bid%5D/page.tsx), [not-found.tsx](../src/app/not-found.tsx)
