# Registro de errores

## Errores que hemos tenido

Plantilla para cada error (el asistente la rellena; tú revisas que la entiendes):

> ### E-01 · Título corto · fecha · fase
> - **Qué vi:** mensaje o comportamiento
> - **Por qué pasaba:** la causa, en sencillo
> - **Cómo se arregló:** el cambio y el archivo
> - **Cómo sé que está arreglado:** la comprobación

_Todavía no hay ninguno._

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
