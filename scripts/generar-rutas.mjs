// Genera public/rutas/{código}.json: las ciudades sugeridas de cada país (la primera es la de llegada), para qué
// tipo de viaje destaca cada una y cómo se siente (scripts/ambiente-ciudades.json) y las que se pueden buscar.
// Los países de scripts/rutas-curadas.json traen sus ciudades sugeridas; los demás usan las más pobladas (GeoNames).
// Uso: node scripts/generar-rutas.mjs <proyecto principal> <carpeta con all-the-cities instalado>
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";

const [principal, carpetaCiudades] = process.argv.slice(2);
const todas = createRequire(`${carpetaCiudades}/package.json`)("all-the-cities");

const SUGERIDAS = 5;
const BUSCABLES = 120;
const RADIO_KM = 6371;
/** Más cerca que esto se toma como la misma ciudad. */
const MISMA_CIUDAD_KM = 12;

const rad = (g) => (g * Math.PI) / 180;
function distanciaKm([lon1, lat1], [lon2, lat2]) {
  const a =
    Math.sin(rad(lat2 - lat1) / 2) ** 2 +
    Math.cos(rad(lat1)) * Math.cos(rad(lat2)) * Math.sin(rad(lon2 - lon1) / 2) ** 2;
  return 2 * RADIO_KM * Math.asin(Math.sqrt(a));
}

const dos = (n) => Math.round(n * 100) / 100;
const curadas = JSON.parse(readFileSync("scripts/rutas-curadas.json", "utf8"));
const tematicas = JSON.parse(readFileSync("scripts/ciudades-tematicas.json", "utf8"));
const ambientes = JSON.parse(readFileSync("scripts/ambiente-ciudades.json", "utf8"));

/** "C3 R2|Frase" → afinidad por tipo de viaje (0 a 3) y el ambiente que describen los viajeros. */
function leerAmbiente(codigo, nombre) {
  const texto = ambientes[codigo]?.[nombre];
  if (!texto) throw new Error(`Falta el ambiente de ${nombre} (${codigo}) en scripts/ambiente-ciudades.json`);
  const [afinidades, ambiente] = texto.split("|");
  const afinidad = Object.fromEntries(
    afinidades.split(" ").map(([letra, nivel]) => [tematicas.codigos[letra], Number(nivel)]),
  );
  return { afinidad, ambiente };
}

function leerCurada(texto, codigo) {
  const [nombre, lat, lon, actividades] = texto.split(",");
  return { nombre, coord: [Number(lon), Number(lat)], actividades: actividades.split(";"), ...leerAmbiente(codigo, nombre) };
}

/** Ciudades escritas a mano: las turísticas y las que se suman según el tipo de viaje. */
const curadasDe = (codigo) =>
  curadas[codigo] && [...curadas[codigo], ...(tematicas.extras[codigo] ?? [])].map((c) => leerCurada(c, codigo));

/** Ciudades del país por población, la capital primero y con su nombre en español. */
function ciudadesDe({ code, capital }) {
  return todas
    .filter((c) => c.country === code && c.featureCode !== "PPLX")
    .sort((a, b) => (b.featureCode === "PPLC") - (a.featureCode === "PPLC") || b.population - a.population)
    .map((c) => ({
      nombre: c.featureCode === "PPLC" && capital ? capital : c.name,
      coord: c.loc.coordinates.map(dos),
      actividades: [],
      afinidad: {},
    }));
}

/** Pone primero la ciudad con el aeropuerto principal cuando no es la capital. */
function conLlegadaPrimero(codigo, ciudades) {
  const llegada = tematicas.llegadas[codigo];
  if (!llegada) return ciudades;
  const ciudad = ciudades.find((c) => c.nombre === llegada);
  if (!ciudad) throw new Error(`No existe ${llegada} en ${codigo}`);
  return [ciudad, ...ciudades.filter((c) => c !== ciudad)];
}

/** Las más pobladas, separadas entre sí (menos separación si el país es chico). */
function sugeridasPorPoblacion(ciudades) {
  for (const separacion of [100, 40, 15, 4]) {
    const elegidas = [];
    for (const ciudad of ciudades) {
      if (elegidas.length === SUGERIDAS) return elegidas;
      if (elegidas.every((e) => distanciaKm(e.coord, ciudad.coord) > separacion)) elegidas.push(ciudad);
    }
    if (elegidas.length === SUGERIDAS || separacion === 4) return elegidas;
  }
}

const origen = readFileSync(`${principal}/data/countries.generated.ts`, "utf8");
const paises = JSON.parse(JSON.parse(origen.match(/JSON\.parse\((".*")\)/)[1]));
mkdirSync("public/rutas", { recursive: true });
for (const pais of paises) {
  const ciudades = conLlegadaPrimero(pais.code, ciudadesDe(pais));
  const sugeridas = curadasDe(pais.code) ?? sugeridasPorPoblacion(ciudades);
  const buscables = ciudades
    .filter((c) => sugeridas.every((s) => distanciaKm(s.coord, c.coord) > MISMA_CIUDAD_KM))
    .slice(0, BUSCABLES)
    .map((c) => [c.nombre, ...c.coord]);
  writeFileSync(`public/rutas/${pais.code}.json`, JSON.stringify({ sugeridas, buscables }));
}
console.log(`${paises.length} países`);
