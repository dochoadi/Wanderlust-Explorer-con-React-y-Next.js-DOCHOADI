// Comprueba el dataset y la lógica de filtrado. Uso: node scripts/check.mjs
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { experiences } from "../src/data/experiences.ts";

const CATEGORIES = ["Adventure", "Culture", "Food", "Wellness", "Nature"];

assert.equal(experiences.length, 100, "debe haber 100 experiencias");
assert.equal(new Set(experiences.map((e) => e.id)).size, 100, "los id no se pueden repetir");
assert.equal(new Set(experiences.map((e) => e.title)).size, 100, "los títulos no se pueden repetir");
for (const e of experiences) {
  assert.equal(typeof e.id, "string", `id debe ser texto: ${e.id}`);
  assert.ok(e.title && e.description, `falta título o descripción en ${e.id}`);
  assert.ok(CATEGORIES.includes(e.category), `categoría no válida en ${e.id}: ${e.category}`);
  assert.match(e.destination, /^[^,]+, [^,]+$/, `destino debe ser "Ciudad, País" en ${e.id}`);
  assert.ok(e.price > 0, `precio no válido en ${e.id}`);
  assert.ok(e.rating >= 0 && e.rating <= 5, `rating no válido en ${e.id}`);
  if (e.imageUrl.startsWith("/")) {
    assert.ok(existsSync(new URL(`../public${e.imageUrl}`, import.meta.url)), `no existe la imagen de ${e.id}`);
  } else {
    assert.ok(e.imageUrl.startsWith("https://"), `imagen no válida en ${e.id}`);
  }
}
for (const c of CATEGORIES) {
  assert.equal(experiences.filter((e) => e.category === c).length, 20, `debe haber 20 de ${c}`);
}
console.log("OK dataset");

const filterFile = new URL("../src/lib/filterExperiences.ts", import.meta.url);
if (!existsSync(filterFile)) {
  console.log("Filtros: pendiente, se crea en la fase 4");
} else {
  const { filterExperiences } = await import(filterFile.href);
  const run = (f) => filterExperiences(experiences, { search: "", category: "", destination: "", ...f });

  assert.equal(run({}).length, 100, "sin filtros salen todas");
  assert.equal(run({ category: "food" }).length, 20, "la categoría ignora mayúsculas");
  assert.ok(run({ search: "VELA" }).length > 0, "la búsqueda ignora mayúsculas");
  assert.ok(run({ search: "VELA" }).every((e) => /vela/i.test(e.title)), "la búsqueda mira el título");
  assert.ok(run({ destination: "croatia" }).every((e) => /croatia/i.test(e.destination)));
  assert.ok(
    run({ search: "vela", category: "adventure", destination: "Croatia" }).length > 0,
    "el enlace de ejemplo del enunciado debe dar resultados",
  );
  assert.equal(run({ search: "zzzz" }).length, 0);
  assert.doesNotThrow(() => run({ search: "(" }), "un paréntesis no puede romper la búsqueda");
  assert.ok(run({ search: "." }).length < 100, "el punto se busca como punto, no como comodín");
  assert.equal(run({ search: "travesia" }).length, run({ search: "travesía" }).length, "la búsqueda ignora las tildes");
  assert.ok(run({ search: "travesia" }).length > 0, "\"travesia\" debe encontrar \"Travesía\"");
  assert.ok(run({ destination: "Medellin" }).length > 0, "\"Medellin\" debe encontrar \"Medellín\"");
  console.log("OK filtros");
}
