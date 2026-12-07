// Genera data/paises.generated.ts con los países de /destinos del sitio principal.
// Uso: node scripts/generar-paises.mjs [ruta del proyecto principal]
import { readFileSync, writeFileSync } from "node:fs";

const principal = process.argv[2] ?? "D:/alalibre";
const origen = readFileSync(`${principal}/data/countries.generated.ts`, "utf8");
const paises = JSON.parse(JSON.parse(origen.match(/JSON\.parse\((".*")\)/)[1])).map((p) => ({
  codigo: p.code,
  nombre: p.name,
  capital: p.capital ?? "",
  lugares: p.landmarks,
}));

writeFileSync(
  "data/paises.generated.ts",
  `// Generado por scripts/generar-paises.mjs. No editar a mano.
import type { Pais } from "@/domain/pais";

export const PAISES: readonly Pais[] = JSON.parse(${JSON.stringify(JSON.stringify(paises))});
`,
);
console.log(`${paises.length} países`);
