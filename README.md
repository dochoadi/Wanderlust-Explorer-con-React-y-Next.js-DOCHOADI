# Wanderlust Explorer con React y Next.js

App multipágina para descubrir, buscar, filtrar y guardar experiencias de viaje. Proyecto educativo de 4Geeks Academy.

[![Abrir en GitHub Codespaces](https://github.com/codespaces/badge.svg)](https://codespaces.new/dochoadi/Wanderlust-Explorer-con-React-y-Next.js-DOCHOADI)

> **Estado:** en preparación. La app se construye siguiendo los prompts de [PROMPTS.md](PROMPTS.md).

| Archivo | Para qué sirve |
| --- | --- |
| [PROMPTS.md](PROMPTS.md) | Los prompts, en orden, con lo que hace cada uno |
| [docs/LOG.md](docs/LOG.md) | Diario y listas de requisitos y evaluación |
| [docs/VERIFICACION.md](docs/VERIFICACION.md) | Pruebas de cada fase, con capturas |
| [docs/ERRORES.md](docs/ERRORES.md) | Errores encontrados y cómo se resolvieron |
| [.claude/skills](.claude/skills) | Skill de diseño `frontend-design`, de Anthropic (licencia Apache 2.0) |
| [AGENTS.md](AGENTS.md) | Reglas que sigue el asistente de IA |

## Design References

Tres webs reales de experiencias de viaje, consultadas el 31/12/2026. Tomamos ideas de estructura, no su marca ni sus colores.

| Referencia | Lo mejor | Cómo lo aplicamos |
| --- | --- | --- |
| [Airbnb Experiences](https://www.airbnb.com/experiences) | La foto manda: grande, con esquinas redondeadas y muy poco texto debajo. El buscador es una sola pieza en forma de píldora | Tarjetas con la foto como protagonista y buscador en píldora |
| [GetYourGuide](https://www.getyourguide.com/s/?q=Rome) | El destino va encima del título, el corazón está en un círculo blanco que se ve sobre cualquier foto, y el buscador y los filtros siguen visibles al bajar | Destino sobre el título, corazón en círculo blanco y barra de filtros fija |
| [Viator](https://www.viator.com/Rome/d511-ttd) | Rating a la izquierda y precio a la derecha, siempre al pie de la tarjeta, así que se comparan de un vistazo. Un solo color de acento, número de resultados visible y migas de pan | Pie de tarjeta alineado, un único acento, contador de resultados y migas de pan en el detalle |

**Lo que dejamos fuera a propósito:** avisos de urgencia ("Likely to sell out"), precios tachados y número de reseñas. Meten presión o ruido, y no tenemos esos datos: sería inventarlos.
