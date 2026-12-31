# Prompts para construir Wanderlust Explorer en Codespaces

Son 10 fases. En cada una copias el prompt en Claude y él hace el resto: ejecuta los comandos, comprueba, enciende la app, hace el commit y lo sube a GitHub. **Tú no escribes nada en la terminal.** Después se revisa cada fase aparte y el resultado queda en [docs/VERIFICACION.md](docs/VERIFICACION.md). No pases a la siguiente fase si algo no va bien: usa el prompt "Algo falla" del final.

## Antes de empezar

1. En el repositorio: **Code → Codespaces → Create codespace on main**.
2. Espera a que termine de prepararse.
3. Abre Claude con su icono en la barra lateral (la extensión ya viene instalada) e inicia sesión la primera vez.
4. Pega el prompt de la fase 1. También vale escribir: `Haz la fase 1 de PROMPTS.md`.

Claude lee solo las reglas del proyecto (`CLAUDE.md` apunta a `AGENTS.md`), por eso los prompts son cortos.

**Permisos:** Claude te pedirá permiso antes de ejecutar comandos. Lee qué hace y acéptalo con un clic.

**Para ver la app:** a partir de la fase 1 se enciende sola. Pestaña **Ports** → puerto 3000 → icono del globo.

## Skills que se usan

| Skill | Fases | Para qué | Instalación |
| --- | --- | --- | --- |
| `frontend-design` | 3, 5 y 6 | Diseño con personalidad, que no parezca plantilla | Ninguna: está en `.claude/skills/` |
| `code-review` | 4 y 7 | Buscar errores en el código | Ninguna: viene con Claude Code |
| `simplify` | 7 | Quitar código repetido o innecesario | Ninguna: viene con Claude Code |

No tienes que llamarlas: cada prompt ya las pide.

---

## Fase 1 · Crear el proyecto

**Qué pasa aquí:** se monta el esqueleto de Next.js. Se genera en una carpeta temporal porque el instalador no acepta carpetas con archivos, y este repositorio ya los tiene.

```text
Lee AGENTS.md, docs/LOG.md y docs/ERRORES.md. Haz solo la fase 1: crear el proyecto Next.js en la raíz de este repositorio, sin perder los archivos que ya existen.

1. Ejecuta, desde la raíz del repositorio:
   npx --yes create-next-app@latest /tmp/nextjs-wanderlust-explorer --typescript --tailwind --eslint --app --src-dir --import-alias "@/*" --disable-git --skip-install --yes
   cat /tmp/nextjs-wanderlust-explorer/AGENTS.md >> AGENTS.md
   rm -f /tmp/nextjs-wanderlust-explorer/{README.md,AGENTS.md,CLAUDE.md}
   cp -R /tmp/nextjs-wanderlust-explorer/. .
   rm -f src/app/.gitkeep
   npm install
2. En next.config.ts conserva lo que haya y añade:
   - allowedDevOrigins: ["*.app.github.dev"]
   - images.remotePatterns para https y el dominio picsum.photos
3. En src/app/layout.tsx pon lang="es", el título "Wanderlust Explorer" y una descripción en español.
4. Comprueba que README.md, PROMPTS.md, docs/ y scripts/ siguen intactos (git status).
5. Ejecuta npm run lint y npm run build.

Actualiza docs/LOG.md y explícame para qué sirve cada carpeta creada, en una frase cada una.

Cierra la fase con el commit "chore: crear proyecto Next.js".
```

**Cómo se sabe que quedó bien:** al abrir el puerto 3000 ves la página de inicio de Next.js.

---

## Fase 2 · Datos y tipos

**Qué pasa aquí:** se crea el "catálogo" de 100 experiencias y la ficha que dice qué datos tiene cada una. Si a una le falta el precio, TypeScript avisa.

Las referencias de diseño ya están en el [README](README.md#design-references). Léelas y cambia lo que no compartas: el instructor puede preguntarte por ellas.

```text
Haz solo la fase 2: tipos y dataset.

1. src/types/experience.ts:
   - CATEGORIES, constante "as const" con Adventure, Culture, Food, Wellness, Nature
   - tipo Category derivado de CATEGORIES
   - interface Experience con id (string), title, description, category, destination, price (number), rating (number) e imageUrl
2. src/data/experiences.ts: array experiences: Experience[] con exactamente 100 objetos escritos uno a uno, sin bucles que generen textos.
   - ids del "1" al "100"; 20 experiencias por categoría
   - títulos y descripciones en español, únicos y creíbles; descripciones de 2-3 frases
   - destination con formato "Ciudad, País", con el país en inglés (por ejemplo "Dubrovnik, Croatia"); al menos 25 países
   - al menos una de Adventure en Croatia con la palabra "vela" en el título
   - rating entre 3.8 y 5; precios variados en euros
   - imageUrl: https://picsum.photos/seed/wanderlust-ID/800/600, cambiando ID por su id
   - importa el tipo con "import type"
3. La sección "## Design References" de README.md ya está escrita: no la cambies. Marca su casilla en docs/LOG.md.
4. Borra los .gitkeep de las carpetas que ya tengan archivos.
5. Ejecuta node scripts/check.mjs y npx tsc --noEmit.

Actualiza docs/LOG.md y explícame qué es una interface con un ejemplo de la vida real.

Cierra la fase con el commit "feat: añadir dataset y tipos".
```

**Cómo se sabe que quedó bien:** Claude te enseña el resultado `OK dataset`. El aviso `MODULE_TYPELESS_PACKAGE_JSON` es normal.

---

## Fase 3 · Navbar, tarjetas y favoritos

**Qué pasa aquí:** se crean las piezas que se repiten en toda la app y la "memoria" de favoritos. Esa memoria está en un solo sitio, por encima de todas las páginas, para que no se borre al navegar.

```text
Haz solo la fase 3: piezas compartidas y estado de favoritos.
Usa la skill frontend-design, respetando AGENTS.md y las Design References del README.

1. src/hooks/useFavorites.tsx: FavoritesProvider con un único useState<string[]> de IDs, y el hook useFavorites que devuelve { favoriteIds, toggleFavorite }. Sigue la decisión 6 de AGENTS.md.
2. src/components/Navbar.tsx: enlaces a Inicio, Explorar, Favoritos y Perfil con <Link>. Marca el activo con usePathname y aria-current="page". "Explorar" también queda activo dentro de /experiences/[id]; "Inicio" solo en "/".
3. src/components/ExperienceCard.tsx: recibe experience, isFavorite y onToggleFavorite como props. Muestra imagen (next/image), categoría, título, destino, precio y rating.
   - Diseño: foto protagonista 4:3 con esquinas redondeadas; etiqueta de categoría arriba a la izquierda y corazón en un círculo blanco de 44 px arriba a la derecha; debajo, destino en pequeño y título en negrita (máximo 2 líneas); al pie, rating a la izquierda y precio en negrita a la derecha, alineados entre tarjetas de la misma fila
   - Sin avisos de urgencia, precios tachados ni número de reseñas: no tenemos esos datos
   - El corazón es un <button> con aria-pressed y aria-label; relleno si es favorito y solo contorno si no
   - El botón no va dentro del enlace: pulsar el corazón no debe abrir el detalle
4. src/components/ExperienceGrid.tsx: cuadrícula que recibe experiences, favoriteIds y onToggleFavorite, y pinta las tarjetas. 1 columna en móvil, 2 en tablet, 3-4 en escritorio.
5. Monta FavoritesProvider y Navbar en src/app/layout.tsx.
6. Define en globals.css una paleta coherente con las Design References: fondo claro, un único color de acento propio (ni el rojo de Airbnb, ni el naranja de GetYourGuide, ni el verde de Viator) y texto con buen contraste. Quita el modo oscuro automático de la plantilla.
7. src/app/experiences/page.tsx, versión provisional: las 100 tarjetas, sin filtros, para poder probar.
8. Ejecuta npm run lint y npm run build.

Actualiza docs/LOG.md y explícame el camino de un clic en el corazón: qué función se llama, qué estado cambia y qué se vuelve a pintar.

Cierra la fase con el commit "feat: añadir navbar, tarjetas y favoritos".
```

**Cómo se sabe que quedó bien:** en `/experiences` hay 100 tarjetas y el corazón se rellena y se vacía.

---

## Fase 4 · Búsqueda y filtros en la URL

**Qué pasa aquí:** es la fase más importante para la nota. Lo que escribes se guarda en la dirección web, así que puedes copiar el enlace y otra persona verá los mismos resultados.

```text
Haz solo la fase 4: búsqueda y filtros con la URL como fuente de verdad. Sigue las decisiones 1 a 5 de AGENTS.md.

1. src/lib/filterExperiences.ts: función pura filterExperiences(list, { search, category, destination }).
   - Título: escapa los caracteres especiales y usa new RegExp(escaped, "i").test(experience.title)
   - Categoría: igualdad sin distinguir mayúsculas
   - Destino: contiene el texto, sin distinguir mayúsculas
   - Un filtro vacío no filtra. Los tres se combinan con "y"
   - Usa solo "import type", para que scripts/check.mjs pueda ejecutarla
2. src/hooks/useFilters.ts: lee useSearchParams y usePathname y devuelve { filters, results, setFilter, clearFilters }.
   - setFilter parte de window.location.search, cambia un solo parámetro, lo borra si queda vacío y usa window.history.replaceState con el pathname
3. src/components/SearchBar.tsx: recibe value y onChange. Input no controlado con defaultValue y ref.
   - useEffect con dependencia [value]: si el input no tiene el foco, copia value en el input. Así se actualiza con "Limpiar filtros" sin perder letras mientras escribes
4. src/components/FilterBar.tsx: botones para "Todas" y las cinco categorías (con aria-pressed y etiqueta en español; en la URL va el valor en inglés y minúsculas), un campo de destino con <input list> y <datalist> con ciudades y países, y "Limpiar filtros".
   - El campo de destino sincroniza su valor igual que SearchBar. Reutiliza, no dupliques el código
   - Diseño: buscador en forma de píldora con icono de lupa; categorías en botones redondeados en una fila que en móvil se desliza en horizontal; el seleccionado se distingue claramente
5. src/components/Explorer.tsx: une todo, deja buscador y filtros fijos arriba al bajar (en móvil, sin tapar más de un tercio de la pantalla), muestra el número de resultados encima de las tarjetas y, si no hay ninguno, el texto exacto "No se encontraron resultados".
6. src/app/experiences/page.tsx: Explorer dentro de <Suspense>.
7. Ejecuta node scripts/check.mjs, npm run lint y npm run build.
8. Usa la skill code-review sobre los cambios de esta fase, corrige los errores reales que encuentre y repite el punto 7.

Actualiza docs/LOG.md y explícame qué ocurre, paso a paso, desde que escribo una letra hasta que cambian las tarjetas.

Cierra la fase con el commit "feat: añadir búsqueda y filtros en la URL".
```

**Cómo se sabe que quedó bien:**
- Añade `?search=vela&category=adventure&destination=Croatia` a `/experiences`: los campos salen rellenos y ya filtrados.
- Prueba cada filtro solo y luego combinado. Mira cómo cambia la URL.
- Escribe `(`: no debe romperse nada.
- Escribe `zzzz`: sale "No se encontraron resultados".

---

## Fase 5 · Resto de páginas

**Qué pasa aquí:** se completan las cinco páginas reutilizando lo que ya existe.

```text
Haz solo la fase 5: Home, Detalle, Favoritos y Perfil. Reutiliza los componentes existentes.
Usa la skill frontend-design, respetando AGENTS.md y las Design References del README.

1. src/app/page.tsx: hero con título, una frase, y un <Link> con aspecto de botón a /experiences.
2. src/app/experiences/[id]/page.tsx: componente de servidor con generateStaticParams y await params. Busca la experiencia por id; si no existe, notFound(). Pásala como prop a ExperienceDetail.
3. src/components/ExperienceDetail.tsx: componente de cliente con toda la información, el corazón y migas de pan (Inicio / Explorar / título) para volver.
   - useEffect con dependencia [experience.title] que cambia document.title y, al salir, restaura el anterior
4. Si el corazón se repite entre la tarjeta y el detalle, extrae FavoriteButton.
5. src/app/favorites/page.tsx: solo las experiencias favoritas, con ExperienceGrid. Si no hay, un mensaje y un enlace a /experiences.
6. src/app/profile/page.tsx: usuario inventado (nombre, avatar con iniciales, ciudad, bio) y el número de favoritos guardados.
7. src/app/not-found.tsx: mensaje en español y enlace al explorador.
8. Ejecuta npm run lint y npm run build.

Actualiza docs/LOG.md y explícame por qué unas páginas son de servidor y otras de cliente.

Cierra la fase con el commit "feat: completar páginas".
```

**Cómo se sabe que quedó bien:** marca 3 favoritos, entra en Favoritos (salen 3) y en Perfil (pone 3). Navega con los enlaces, sin recargar: si recargas se borran, y es lo esperado. Prueba también `/experiences/999`.

---

## Fase 6 · Diseño responsivo y accesibilidad

**Qué pasa aquí:** se pule el aspecto y se comprueba que funciona bien en el móvil.

```text
Haz solo la fase 6: revisión visual. No añadas funciones ni dependencias.
Usa la skill frontend-design, respetando AGENTS.md y las Design References del README.

1. Revisa las cinco páginas a 375, 768 y 1280 px. Sin scroll horizontal, sin textos cortados y con botones de al menos 44 px en móvil.
2. Unifica entre páginas: ancho máximo, espaciados, bordes, tipografía y color de acento.
3. Accesibilidad: labels en los campos, foco visible con teclado, texto alternativo en las imágenes, contraste suficiente y un solo h1 por página.
4. Corrige lo señalado en docs/VERIFICACION.md:
   - En móvil, las migas de pan del detalle saltan de línea y quedan pegadas a la foto
   - Sin resultados, conserva el texto exacto "No se encontraron resultados" y añade debajo una sugerencia y un botón para limpiar los filtros
5. Compara el resultado con las Design References del README y dime qué se parece y qué no.
6. Ejecuta npm run lint y npm run build.

Si no puedes abrir un navegador, dilo y dame la lista exacta de lo que tengo que mirar yo. No marques como comprobado nada que no hayas visto.
Actualiza docs/LOG.md.

Cierra la fase con el commit "style: mejorar diseño responsivo".
```

**Cómo se sabe que quedó bien:** abre la app en una pestaña, pulsa `F12`, activa la vista de móvil y recorre las cinco páginas.

---

## Fase 7 · Auditoría contra la evaluación

**Qué pasa aquí:** el asistente hace de profesor. Lánzalo en una **conversación nueva**, para que revise el código sin dar por bueno lo que hizo antes.

```text
Actúa como evaluador exigente. No has escrito este código. Lee AGENTS.md, docs/LOG.md y todo src/.

1. Ejecuta y muéstrame el resultado de: node scripts/check.mjs, npm run lint, npx tsc --noEmit y npm run build.
2. Rellena en docs/LOG.md la tabla "Qué se evalúa" y las casillas de "Qué debes hacer". Cada una con una prueba concreta: archivo y línea, comando o pasos. Si no puedes comprobar algo, escribe "pendiente de comprobar a mano" y no lo marques.
3. Busca además:
   - useEffect con dependencias que falten o que puedan crear bucles
   - <a href> internos, any, tipos duplicados o código sin usar
   - dependencias o usos de localStorage no permitidos
4. Usa la skill code-review sobre todo src/ y suma lo que encuentre.
5. Dame la lista de fallos, de más a menos grave, en lenguaje sencillo. Espera mi visto bueno antes de cambiar nada.
```

Cuando hayas leído la lista:

```text
Arregla los fallos de la lista. Anota cada uno en docs/ERRORES.md con la plantilla, y después usa la skill simplify sobre src/ sin cambiar el comportamiento. Repite las cuatro comprobaciones de la auditoría y actualiza la tabla de docs/LOG.md.

Cierra la fase con el commit "docs: auditar criterios de evaluación".
```

**Cómo se sabe que quedó bien:** los 12 criterios están en ✅. Los que quedaron "a mano" los has mirado tú.

---

## Fase 8 · Resumen en lenguaje coloquial

**Qué pasa aquí:** sale el documento para entender y defender el proyecto.

```text
Haz solo la fase 8: resumen del proyecto. Las fotos y el README se hacen después, en las fases 9 y 10.

1. Crea docs/RESUMEN.md, escrito como si se lo contaras a un amigo que no programa. Basado en el código real, no en lo que se planeó:
   - Qué hace la app, en un párrafo
   - Un recorrido por cada página
   - Las piezas clave con una comparación cotidiana: componente, props, useState, useEffect, custom hook, query params, regex, Context
   - Qué pasa por dentro al buscar "vela" y al pulsar un corazón
   - Qué problemas hubo y cómo se resolvieron (de docs/ERRORES.md)
   - Qué no hace la app y por qué
   - 10 preguntas que podría hacerme el instructor, con respuestas cortas y el archivo donde se ve
2. Borra los .gitkeep que queden.
3. Ejecuta npm run build y node scripts/check.mjs y actualiza docs/LOG.md.

Cierra la fase con el commit "docs: añadir resumen final".
```

**Cómo se sabe que quedó bien:** lee `docs/RESUMEN.md` e intenta responder las 10 preguntas sin mirar.

---

## Fase 9 · Fotos reales

**Qué pasa aquí:** hasta ahora las fotos son de relleno y no tienen que ver con el texto. Se cambian por fotos reales de Wikimedia Commons, que son gratuitas a condición de citar al autor. Se guardan en el proyecto para que no dependan de otra web. Es una fase lenta: hay que pedirlas poco a poco.

```text
Haz solo la fase 9: sustituir las fotos de Picsum por fotos reales de Wikimedia Commons que encajen con cada experiencia.

1. Escribe el script de búsqueda en /tmp, no en el proyecto, y sin instalar dependencias en él. Usa la API de commons.wikimedia.org:
   - Busca en inglés por lugar y actividad (por ejemplo "Kawarau Bridge bungee"). Si no hay nada bueno, prueba solo la actividad o solo el lugar
   - Una petición cada 5 segundos como mínimo, sin paralelo. Si responde 429 o "too busy", espera varios minutos y continúa donde lo dejaste. Guarda el progreso para no repetir
   - User-Agent genérico, sin mi nombre ni mi email
   - Solo licencias CC0, dominio público, CC BY o CC BY-SA. Fotos horizontales, sin mapas, logos, carteles ni dibujos
2. Prueba primero con 5 experiencias, enséñame el resultado y espera mi visto bueno antes de seguir con el resto.
3. Descarga la versión de 960 px en public/images/experiences/ID.jpg. Menos de 20 MB en total.
4. Abre y mira cada foto, por ejemplo en hojas de contacto de 9 en 9. Cambia las que no encajen, se vean mal o muestren a una persona reconocible en primer plano.
5. Añade a la interface Experience el campo imageCredit (string: autor y licencia). En experiences.ts actualiza imageUrl ("/images/experiences/ID.jpg") e imageCredit. No toques los demás campos.
6. En ExperienceDetail muestra debajo de la foto, en pequeño, "Foto: " y el crédito.
7. Crea docs/CREDITOS.md: tabla con experiencia, título de la foto, autor, licencia y enlace a su página en Commons.
8. Si alguna experiencia se queda sin foto adecuada, conserva la de Picsum, pon "Imagen de ejemplo (Picsum)" como crédito y dime cuáles son. Si no queda ninguna de Picsum, quita su dominio de next.config.ts.
9. Actualiza en docs/RESUMEN.md lo que haya cambiado. Ejecuta node scripts/check.mjs, npm run lint y npm run build.

Actualiza docs/LOG.md y explícame qué es una licencia Creative Commons y por qué hay que citar al autor.

Cierra la fase con el commit "feat: usar fotos reales con créditos".
```

**Cómo se sabe que quedó bien:** recorre `/experiences` y mira si cada foto encaja con su título. Si alguna no te convence, díselo a Claude con el título de la experiencia.

---

## Fase 10 · README de portada y entrega

**Qué pasa aquí:** el README es lo primero que ve tu instructor. Se hace al final porque necesita capturas de la app terminada. GitHub no permite JavaScript en un README, así que lo "interactivo" se consigue con un GIF, secciones que se despliegan, imágenes en las que se puede hacer clic y diagramas.

```text
Haz solo la fase 10: un README.md de portada, visual e interactivo dentro de lo que GitHub permite. Describe solo lo que la app hace de verdad: lee el código antes de escribir.

1. Capturas reales de la app en docs/images/:
   - Instala Playwright, Chromium y ffmpeg fuera del proyecto (en /tmp). No cambies package.json ni package-lock.json
   - Con la app en http://localhost:3000, y esperando a que carguen las imágenes, captura a 1280x800: home.png, explorer.png, filters.png (/experiences?search=vela&category=adventure&destination=Croatia), detail.png, favorites.png y profile.png
   - Captura mobile.png a 390x844
   - Para favorites.png y profile.png marca antes 3 corazones y navega con los enlaces de la Navbar: al recargar se borran
   - demo.gif, de 10-15 segundos y menos de 5 MB: buscar "vela", ver cambiar los resultados, marcar un corazón y abrir Favoritos
   - Abre cada imagen y comprueba que no sale en blanco ni a medio cargar. Si no puedes generarlas, dímelo y dame la lista para hacerlas yo. No uses imágenes falsas
2. README.md en español, en este orden:
   - Portada centrada: nombre, una frase, badges (Next.js, React, TypeScript, Tailwind, con las versiones de package.json) y botón de Codespaces
   - demo.gif
   - Índice con enlaces a cada sección
   - "Qué puedes hacer": las funciones, cada una con el archivo donde está
   - "Recorrido": tabla con las capturas; cada imagen enlaza a su versión grande
   - "Pruébalo": 3 filtros de ejemplo con su URL y el resultado esperado
   - "Cómo funciona": un diagrama mermaid del camino URL → useFilters → tarjetas y otro de los favoritos
   - Secciones desplegables con <details>: estructura de carpetas, decisiones técnicas, errores resueltos y preguntas frecuentes
   - "Requisitos cumplidos": los 12 criterios de evaluación con enlace a la prueba en docs/LOG.md
   - "Cómo ejecutarlo" en Codespaces y en local
   - "## Design References", conservando el título exacto y su contenido
   - Enlaces a docs/RESUMEN.md, docs/LOG.md, docs/ERRORES.md, docs/CREDITOS.md y PROMPTS.md
3. Texto alternativo en todas las imágenes. Rutas relativas. Comprueba que cada archivo enlazado existe.
4. Quita el aviso "en preparación". Ejecuta npm run lint, npm run build y node scripts/check.mjs, y cierra docs/LOG.md.

Cierra la fase con el commit "docs: crear README de portada".
```

**Cómo se sabe que quedó bien:** abre el repositorio en GitHub. El GIF se mueve, las imágenes cargan, los diagramas se dibujan y las secciones se despliegan.

**Entrega:** comparte la URL del repositorio con tu instructor. Si despliegas en Vercel, pon la URL en la descripción del repositorio (es un plus, no un requisito).

---

## Prompts de apoyo

**Algo falla:**

```text
Tengo este error en la fase NÚMERO: PEGA AQUÍ EL MENSAJE COMPLETO
Lo que hice justo antes: DESCRÍBELO
Mira primero docs/ERRORES.md. Explícame la causa en sencillo, arréglala en su origen y anótala en docs/ERRORES.md. Comprueba que el error ya no sale y cierra la fase con un commit que empiece por "fix:".
```

**Revisar si una fase quedó bien:**

```text
Revisa la fase NÚMERO de PROMPTS.md. Lee antes AGENTS.md.

1. Mira git status y git log, y comprueba si hay commits sin subir a GitHub.
2. Repasa punto por punto lo que pedía la fase y dime cuáles cumplen y cuáles no, con la prueba de cada uno.
3. Ejecuta las comprobaciones de la fase.
4. Completa lo que falte. Si la fase no se había hecho, hazla entera.
5. Haz git pull --rebase --autostash y cierra la fase con su commit. Confírmame que el push ha llegado a GitHub.
```

**No entiendo algo:**

```text
Explícame el archivo RUTA como si llevara dos semanas programando. Qué hace, quién lo usa y qué pasaría si lo borro. No cambies nada. Al final hazme 2 preguntas para ver si lo he entendido.
```

**Vuelvo otro día:**

```text
Retomamos el proyecto. Ejecuta tú todos los comandos.

1. Mira git status. Si hay cambios sin guardar, dime cuáles son y no los borres.
2. Haz git pull --rebase --autostash. Si hay conflicto, párate y explícamelo.
3. Lee AGENTS.md, PROMPTS.md, docs/LOG.md, docs/VERIFICACION.md y los últimos commits.
4. Si falta node_modules, ejecuta npm install. Si http://localhost:3000 no responde, arranca npm run dev en segundo plano.
5. Ejecuta node scripts/check.mjs y npm run lint para confirmar que todo sigue bien.
6. Dime en pocas líneas qué fases están terminadas, si alguna quedó a medias y cuál es la siguiente.
7. Continúa con esa fase siguiendo su prompt de PROMPTS.md. Si quedó a medias, aprovecha lo que ya esté hecho. Respeta sus paradas: si pide mi visto bueno, espera.
```
