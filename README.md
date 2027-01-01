<div align="center">

# Wanderlust Explorer

**Busca, filtra y guarda 100 experiencias de viaje por todo el mundo.**

[![Next.js 16.5.3](https://img.shields.io/badge/Next.js-16.5.3-000000?logo=nextdotjs&logoColor=white)](package.json)
[![React 19.3.1](https://img.shields.io/badge/React-19.3.1-087EA4?logo=react&logoColor=white)](package.json)
[![TypeScript 5](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](package.json)
[![Tailwind CSS 4.3.3](https://img.shields.io/badge/Tailwind_CSS-4.3.3-0E7490?logo=tailwindcss&logoColor=white)](package.json)

[![Abrir en GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/dochoadi/Wanderlust-Explorer-con-React-y-Next.js-DOCHOADI)

![Demostración: se escribe "vela" en el buscador, quedan 2 experiencias, se marca un corazón y aparece en Favoritos](docs/images/demo.gif)

</div>

Proyecto educativo de 4Geeks Academy, hecho con React y Next.js. Las experiencias y el usuario son inventados; las fotos son reales, de Wikimedia Commons.

## Índice

- [Qué puedes hacer](#qué-puedes-hacer)
- [Recorrido](#recorrido)
- [Pruébalo](#pruébalo)
- [Cómo funciona](#cómo-funciona)
- [Por dentro](#por-dentro)
- [Requisitos cumplidos](#requisitos-cumplidos)
- [Cómo ejecutarlo](#cómo-ejecutarlo)
- [Design References](#design-references)
- [Más documentación](#más-documentación)

## Qué puedes hacer

| Función | Dónde está |
| --- | --- |
| Buscar por título, sin preocuparte de mayúsculas ni tildes | [SearchBar.tsx](src/components/SearchBar.tsx), [filterExperiences.ts](src/lib/filterExperiences.ts) |
| Filtrar por categoría y por ciudad o país, y combinarlo con la búsqueda | [FilterBar.tsx](src/components/FilterBar.tsx), [useFilters.ts](src/hooks/useFilters.ts) |
| Compartir una búsqueda: los filtros van en la dirección de la página | [useFilters.ts](src/hooks/useFilters.ts) |
| Ver la ficha de cada experiencia, con precio, valoración y autor de la foto | [ExperienceDetail.tsx](src/components/ExperienceDetail.tsx) |
| Guardar favoritos con un corazón y verlos juntos | [FavoriteButton.tsx](src/components/FavoriteButton.tsx), [useFavorites.tsx](src/hooks/useFavorites.tsx) |
| Ver en el perfil cuántas experiencias llevas guardadas | [profile/page.tsx](src/app/profile/page.tsx) |
| Usarla en el móvil, la tableta o el ordenador | [PageLayout.tsx](src/components/PageLayout.tsx), [ExperienceGrid.tsx](src/components/ExperienceGrid.tsx) |

Los favoritos se borran al recargar la página: el enunciado deja fuera guardarlos.

## Recorrido

Pulsa una captura para verla en grande.

| Inicio | Explorar | Filtros combinados |
| :---: | :---: | :---: |
| [<img src="docs/images/home.png" width="260" alt="Portada con el título, el botón para explorar y tres fotos de experiencias">](docs/images/home.png) | [<img src="docs/images/explorer.png" width="260" alt="Explorador con el buscador, los filtros y las tarjetas de las 100 experiencias">](docs/images/explorer.png) | [<img src="docs/images/filters.png" width="260" alt="Explorador filtrado por vela, Aventura y Croatia, con 2 experiencias">](docs/images/filters.png) |
| **Detalle** | **Favoritos** | **Perfil** |
| [<img src="docs/images/detail.png" width="260" alt="Ficha de la travesía en vela, con su foto, su descripción y su precio">](docs/images/detail.png) | [<img src="docs/images/favorites.png" width="260" alt="Página de Favoritos con las 3 experiencias marcadas">](docs/images/favorites.png) | [<img src="docs/images/profile.png" width="260" alt="Perfil de Lucía Romero con 3 experiencias guardadas">](docs/images/profile.png) |

<div align="center">

**En el móvil**

[<img src="docs/images/mobile.png" width="220" alt="Explorador en un móvil, con las tarjetas en una sola columna">](docs/images/mobile.png)

</div>

## Pruébalo

Con la app abierta, añade esto al final de su dirección. Los campos aparecen ya rellenos.

| Qué buscas | Dirección | Resultado esperado |
| --- | --- | --- |
| Vela en Croacia | `/experiences?search=vela&category=adventure&destination=Croatia` | 2: la travesía por las islas Elafiti y el curso de vela de Split |
| Yoga para desconectar | `/experiences?search=yoga&category=wellness` | 2: el amanecer entre arrozales de Ubud y la masía de Girona |
| Algo que no existe | `/experiences?search=zzzz` | "No se encontraron resultados" y un botón para limpiar los filtros |

Las ciudades y los países van en inglés: `Rome`, no `Roma`.

## Cómo funciona

**Los filtros.** La dirección de la página es el único sitio donde se guardan.

```mermaid
flowchart LR
  A["Escribes o eliges un filtro"] --> B["useFilters cambia la URL"]
  B --> C["URL: ?search=vela"]
  L["Abres un enlace con filtros"] --> C
  C --> D["useFilters lee la URL"]
  D --> E["filterExperiences repasa las 100"]
  E --> F["Tarjetas con los resultados"]
```

**Los favoritos.** Hay una sola lista para toda la app, y las tarjetas la reciben como props.

```mermaid
flowchart LR
  P["FavoritesProvider: useState con los IDs"] -->|useFavorites| V["Explorar y Favoritos"]
  P -->|useFavorites| D["Detalle: su propio corazón"]
  P -->|useFavorites| R["Perfil: cuenta los guardados"]
  V -->|"isFavorite y onToggleFavorite"| T["ExperienceCard"]
  T -->|"pulsas el corazón"| G["toggleFavorite añade o quita el ID"]
  D -->|"pulsas el corazón"| G
  G --> P
```

## Por dentro

<details>
<summary><strong>Estructura de carpetas</strong></summary>

```text
src/
├── app/            Las páginas: cada carpeta es una ruta
│   ├── page.tsx                  Inicio
│   ├── experiences/page.tsx      Explorar
│   ├── experiences/[id]/page.tsx Detalle
│   ├── favorites/page.tsx        Favoritos
│   ├── profile/page.tsx          Perfil
│   ├── not-found.tsx             Página no encontrada
│   └── layout.tsx                Navbar y favoritos, comunes a todas
├── components/     Las piezas que se ven: tarjeta, buscador, filtros…
├── hooks/          useFilters, useFavorites y useSyncedInput
├── lib/            El filtrado, los nombres de las categorías y el rating
├── data/           Las 100 experiencias
└── types/          La interface Experience
public/images/      Las fotos
scripts/check.mjs   Comprueba los datos y los filtros
docs/               Resumen, diario, errores, pruebas y créditos
```

</details>

<details>
<summary><strong>Decisiones técnicas</strong></summary>

- **Los filtros viven en la URL, no en `useState`.** Con una sola copia, el campo, el enlace y los resultados no pueden contradecirse.
- **La URL se cambia con `window.history.replaceState`.** Next.js avisa a `useSearchParams` y la página no se recarga.
- **Los favoritos usan un único `useState` y Context.** Un layout de Next.js no puede pasar props a sus páginas. Context, que viene con React, los lleva a cada página, y de ahí a las tarjetas van como props.
- **El texto se prepara antes de crear la regex.** Se quitan las tildes, se escapan símbolos como `(` y se recorta a 100 caracteres.
- **Sin librerías de estado.** Las únicas dependencias de la app son Next.js y React.

</details>

<details>
<summary><strong>Errores resueltos</strong></summary>

| Qué pasaba | Cómo se arregló |
| --- | --- |
| Filtrar por "Ica" (Perú) mostraba también Costa Rica | Si escribes el nombre exacto de un lugar, tiene que coincidir entero |
| "travesia", sin tilde, no encontraba nada | Se quitan las tildes antes de comparar |
| Un texto de 50.000 letras rompía la página | Solo se usan los 100 primeros caracteres |
| El título de la pestaña volvía al general al abrir una ficha | La ficha vigila ese cambio y lo corrige |

Están todos, con su causa y su comprobación, en [docs/ERRORES.md](docs/ERRORES.md).

</details>

<details>
<summary><strong>Preguntas frecuentes</strong></summary>

**¿Por qué se borran mis favoritos al recargar?** Viven en la memoria de la página. El enunciado deja fuera guardarlos.

**¿Por qué "Roma" no encuentra nada?** Los destinos están en inglés. Prueba con `Rome`.

**¿Puedo reservar?** No. Es un proyecto para practicar y las experiencias son inventadas.

**¿Qué pasa si abro una ficha que no existe?** Sale una página que lo explica y te devuelve al explorador.

**¿De dónde salen las fotos?** De Wikimedia Commons, con licencias que permiten usarlas. El autor figura en cada ficha y en [docs/CREDITOS.md](docs/CREDITOS.md).

Hay más, pensadas para la defensa del proyecto, en [docs/RESUMEN.md](docs/RESUMEN.md).

</details>

## Requisitos cumplidos

Cada criterio enlaza a la tabla de [docs/LOG.md](docs/LOG.md#qué-se-evalúa-imagen-3), con la prueba y el archivo.

| # | Criterio | Prueba |
| :---: | --- | :---: |
| 1 | 5 páginas o más, sin recargas completas entre rutas | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 2 | La búsqueda filtra por título con regex | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 3 | Categoría y destino funcionan solos y combinados con la búsqueda | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 4 | Filtros y búsqueda se reflejan en la URL | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 5 | Con query params, inputs prerrellenados y resultados ya filtrados | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 6 | `useEffect` con dependencias correctas, sin bucles | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 7 | `useState` gestiona favoritos y se pasa como props | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 8 | Un custom hook con lógica significativa | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 9 | Componentes divididos de forma lógica | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 10 | Tipos e interfaces consistentes | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 11 | Responsiva y coherente entre páginas | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |
| 12 | Referencias de diseño en el README | [✅ Ver](docs/LOG.md#qué-se-evalúa-imagen-3) |

Sin comprobar todavía: un móvil real, Safari y un lector de pantalla.

## Cómo ejecutarlo

**En Codespaces, sin instalar nada**

1. Pulsa el botón **Open in GitHub Codespaces** de arriba y crea el Codespace.
2. Espera a que termine de prepararse. La app arranca sola.
3. Se abre en una pestaña del editor. Si no aparece, ve a la pestaña **Ports** y abre el puerto 3000.

**En tu ordenador**

Necesitas [Node.js](https://nodejs.org) 24, la versión con la que se ha probado.

```bash
git clone https://github.com/dochoadi/Wanderlust-Explorer-con-React-y-Next.js-DOCHOADI.git
cd Wanderlust-Explorer-con-React-y-Next.js-DOCHOADI
npm install
npm run dev
```

Abre <http://localhost:3000>.

Para repetir las comprobaciones: `npm run lint`, `npm run build` y `node scripts/check.mjs`.

## Design References

Tres webs reales de experiencias de viaje, consultadas el 31/12/2026. Tomamos ideas de estructura, no su marca ni sus colores.

| Referencia | Lo mejor | Cómo lo aplicamos |
| --- | --- | --- |
| [Airbnb Experiences](https://www.airbnb.com/experiences) | La foto manda: grande, con esquinas redondeadas y muy poco texto debajo. El buscador es una sola pieza en forma de píldora | Tarjetas con la foto como protagonista y buscador en píldora |
| [GetYourGuide](https://www.getyourguide.com/s/?q=Rome) | El destino va encima del título, el corazón está en un círculo blanco que se ve sobre cualquier foto, y el buscador y los filtros siguen visibles al bajar | Destino sobre el título, corazón en círculo blanco y barra de filtros fija |
| [Viator](https://www.viator.com/Rome/d511-ttd) | Rating a la izquierda y precio a la derecha, siempre al pie de la tarjeta, así que se comparan de un vistazo. Un solo color de acento, número de resultados visible y migas de pan | Pie de tarjeta alineado, un único acento, contador de resultados y migas de pan en el detalle |

**Lo que dejamos fuera a propósito:** avisos de urgencia ("Likely to sell out"), precios tachados y número de reseñas. Meten presión o ruido, y no tenemos esos datos: sería inventarlos.

## Más documentación

| Archivo | Qué encontrarás |
| --- | --- |
| [docs/RESUMEN.md](docs/RESUMEN.md) | La app explicada con palabras sencillas, y 10 preguntas con respuesta |
| [docs/LOG.md](docs/LOG.md) | El diario del proyecto y los requisitos, con su prueba |
| [docs/VERIFICACION.md](docs/VERIFICACION.md) | La revisión independiente de cada fase, con capturas |
| [docs/ERRORES.md](docs/ERRORES.md) | Los errores encontrados y cómo se resolvieron |
| [docs/CREDITOS.md](docs/CREDITOS.md) | Autor, licencia y enlace de cada foto |
| [PROMPTS.md](PROMPTS.md) | Las instrucciones que se dieron al asistente de IA, fase a fase |
| [AGENTS.md](AGENTS.md) | Las reglas que siguió el asistente |
| [.claude/skills](.claude/skills) | La skill de diseño `frontend-design`, de Anthropic (licencia Apache 2.0) |
