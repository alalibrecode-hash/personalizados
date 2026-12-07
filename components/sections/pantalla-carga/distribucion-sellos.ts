import type { Sello } from "@/domain/sello";

/** Sello ya colocado: centro en % de la hoja, giro en grados y tamaño relativo. */
export type SelloColocado = { sello: Sello; x: number; y: number; giro: number; escala: number };

const COLUMNAS = 6;
const FILAS = 8;
/** Sellos de países que cubren la hoja (sin contar el redondo del centro). */
const TOTAL_SELLOS = COLUMNAS * FILAS;
/** Salto entre celdas al pegar (sin divisores comunes con el total): así caen salteados por la hoja. */
const SALTO = 7;
const ANCHO_CELDA = 100 / COLUMNAS;
const ALTO_CELDA = 100 / FILAS;

/** Variación entera y repetible entre -max y max: igual en el servidor y en el navegador. */
const variar = (semilla: number, factor: number, max: number) => ((semilla * factor) % (2 * max + 1)) - max;

/** En cada vuelta de la lista, los países alternan entre entrada y salida. */
function selloNumero(sellos: readonly Sello[], i: number): Sello {
  const sello = sellos[i % sellos.length];
  const vueltas = Math.floor(i / sellos.length);
  if (vueltas % 2 === 0) return sello;
  return { ...sello, movimiento: sello.movimiento === "ENTRADA" ? "SALIDA" : "ENTRADA" };
}

/** Collage: una retícula desfasada e irregular de sellos encimados, en el orden en que se pegan. */
export function distribuirSellos(sellos: readonly Sello[]): SelloColocado[] {
  if (sellos.length === 0) return [];
  return Array.from({ length: TOTAL_SELLOS }, (_, i) => {
    const celda = (i * SALTO) % TOTAL_SELLOS;
    const fila = Math.floor(celda / COLUMNAS);
    const desfase = fila % 2 === 0 ? 0.3 : 0.7;
    return {
      sello: selloNumero(sellos, i),
      x: ((celda % COLUMNAS) + desfase) * ANCHO_CELDA + variar(celda, 5, 3),
      y: (fila + 0.5) * ALTO_CELDA + variar(celda, 7, 2),
      giro: variar(celda, 17, 24),
      escala: 1 + variar(celda, 3, 4) / 40,
    };
  });
}
