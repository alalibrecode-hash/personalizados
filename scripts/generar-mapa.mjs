// Genera el SVG del mapa del mundo del banner, con piezas de los países
// iluminadas por detrás (como un mapa de madera con luz en la pared), los nombres de los países que ya visitamos,
// los océanos y una rosa de los vientos. Se ve solo bajo la linterna del mouse (ver linterna-mapa.ts).
// Fuente: world-atlas (Natural Earth 1:50m). Usa las librerías instaladas en el sitio principal.
// El SVG pesa más de 1 MB: se convierte a webp (con sharp) al tamaño en que se muestra, en
// public/images/portada/mapa-mundo-2026.webp (computadora) y mapa-mundo-movil-2026.webp (celular).
// Uso: node scripts/generar-mapa.mjs <proyecto principal> <svg de salida>
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";

const [principal, salida] = process.argv.slice(2);
const requerir = createRequire(`${principal}/package.json`);
const { feature } = requerir("topojson-client");
const { geoMercator, geoPath, geoCentroid } = await import(pathToFileURL(requerir.resolve("d3-geo")).href);
const mundo = requerir("world-atlas/countries-50m.json");

const ANCHO = 1920;
const ALTO = 1080;
/** Aire alrededor del mapa, para que se vea completo aun recortado en pantallas anchas. */
const MARGEN = { x: 70, arriba: 70, abajo: 40 };
const ANTARTIDA = "010";

// Colores de la marca (tokens de app/globals.css).
const TINTA = "#00002e"; // --color-tinta
const NIEBLA = "#e5ebf5"; // --color-niebla
const BLANCO = "#ffffff"; // --color-blanco
/** Pared: niebla oscurecida con tinta, para que se note la luz blanca detrás de las piezas. */
const PARED = "#acb0c3";

/** Países que ya visitamos (CONTEXTO-ALA-LIBRE.md), con su nombre. Solo se rotulan los que tienen espacio. */
const VISITADOS = {
  "643": "RUSIA",
  "156": "CHINA",
  "356": "INDIA",
  "076": "BRASIL",
  "124": "CANADÁ",
  "484": "MÉXICO",
  "604": "PERÚ",
  "710": "SUDÁFRICA",
  "792": "TURQUÍA",
  "170": "COLOMBIA",
  "250": "FRANCIA",
  "392": "JAPÓN",
  "380": "ITALIA",
  "400": "JORDANIA",
  "320": "GUATEMALA",
  "188": "COSTA RICA",
};
/** Países donde el nombre no cabe a este tamaño: no se rotulan. */
const SIN_ROTULO = new Set(["320", "188", "380", "400", "392", "250"]);

/** Nombre de cada océano en dos renglones, como en los mapas de pared. */
const OCEANOS = [
  { texto: "PACÍFICO", lon: -140, lat: 5 },
  { texto: "ATLÁNTICO", lon: -20, lat: -22 },
  { texto: "ÍNDICO", lon: 78, lat: -25 },
  { texto: "ÁRTICO", lon: -8, lat: 76 },
];
const RENGLON_OCEANO = 26;

const paises = feature(mundo, mundo.objects.countries).features.filter((p) => p.id !== ANTARTIDA);
const proyeccion = geoMercator().fitExtent(
  [
    [MARGEN.x, MARGEN.arriba],
    [ANCHO - MARGEN.x, ALTO - MARGEN.abajo],
  ],
  { type: "FeatureCollection", features: paises },
);
const trazo = geoPath(proyeccion).digits(1);
const punto = (lon, lat) => proyeccion([lon, lat]).map((n) => n.toFixed(0));

const piezas = paises.map((p) => `<path d="${trazo(p)}"/>`).join("");

const rotulos = paises
  .filter((p) => VISITADOS[p.id] && !SIN_ROTULO.has(p.id))
  .map((p) => {
    const [x, y] = proyeccion(geoCentroid(p)).map((n) => n.toFixed(0));
    return `<text x="${x}" y="${y}">${VISITADOS[p.id]}</text>`;
  })
  .join("");

const oceanos = OCEANOS.map(({ texto, lon, lat }) => {
  const [x, y] = punto(lon, lat);
  return `<text x="${x}" y="${y}"><tspan x="${x}">OCÉANO</tspan><tspan x="${x}" dy="${RENGLON_OCEANO}">${texto}</tspan></text>`;
}).join("");

/** Rosa de los vientos: estrella de ocho puntas, fina, en el Pacífico sur. */
function rosa(cx, cy, r) {
  const puntas = Array.from({ length: 16 }, (_, i) => {
    const angulo = (i * Math.PI) / 8 - Math.PI / 2;
    const largo = i % 4 === 0 ? r : i % 2 === 0 ? r * 0.6 : r * 0.16;
    return `${(cx + Math.cos(angulo) * largo).toFixed(1)},${(cy + Math.sin(angulo) * largo).toFixed(1)}`;
  });
  return `<polygon points="${puntas.join(" ")}"/>`;
}
const [rosaX, rosaY] = punto(-125, -42).map(Number);

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${ANCHO} ${ALTO}" preserveAspectRatio="xMidYMid slice">
<defs>
<radialGradient id="pared" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="${NIEBLA}" stop-opacity=".35"/><stop offset="1" stop-color="${TINTA}" stop-opacity=".12"/></radialGradient>
<filter id="luz" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur in="SourceAlpha" stdDeviation="9" result="difusa"/><feFlood flood-color="${BLANCO}"/><feComposite in2="difusa" operator="in" result="halo"/><feMerge><feMergeNode in="halo"/><feMergeNode in="halo"/><feMergeNode in="halo"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
<filter id="relieve" x="-5%" y="-5%" width="110%" height="110%"><feDropShadow dx="0" dy="2" stdDeviation="1.5" flood-color="${TINTA}" flood-opacity=".45"/></filter>
</defs>
<rect width="${ANCHO}" height="${ALTO}" fill="${PARED}"/>
<rect width="${ANCHO}" height="${ALTO}" fill="url(#pared)"/>
<g filter="url(#luz)" fill="${TINTA}" fill-opacity=".9" stroke="${NIEBLA}" stroke-opacity=".22" stroke-width=".7" stroke-linejoin="round">${piezas}</g>
<g fill="${NIEBLA}" fill-opacity=".72" font-family="'League Spartan','Arial',sans-serif" font-weight="700" font-size="15" letter-spacing="1.5" text-anchor="middle" dominant-baseline="middle">${rotulos}</g>
<g filter="url(#relieve)" fill="${BLANCO}" font-family="'League Spartan','Arial',sans-serif" font-weight="700" font-size="20" letter-spacing="5" text-anchor="middle">${oceanos}</g>
<g filter="url(#relieve)" fill="${BLANCO}">${rosa(rosaX, rosaY, 70)}<circle cx="${rosaX}" cy="${rosaY}" r="4" fill="${TINTA}"/></g>
</svg>
`;

writeFileSync(salida, svg);
console.log(`${paises.length} países · ${(svg.length / 1024).toFixed(0)} KB`);
