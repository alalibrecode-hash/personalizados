/** Sin acentos, mayúsculas ni signos. */
export const normalizar = (texto: string) =>
  texto
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Letras que suenan igual en español, en el orden en que se aplican. */
const SONIDOS: readonly [RegExp, string][] = [
  [/ch/g, "1"], // se guarda aparte para no perderla al quitar la h
  [/ph/g, "f"],
  [/h/g, ""],
  [/qu(?=[ei])/g, "k"],
  [/c(?=[ei])/g, "s"],
  [/[cq]/g, "k"],
  [/z/g, "s"],
  [/gu(?=[ei])/g, "g"],
  [/g(?=[ei])/g, "j"],
  [/[vw]/g, "b"],
  [/x/g, "j"],
  [/ll/g, "y"],
  [/y(?![aeiou])/g, "i"],
  [/(.)\1+/g, "$1"],
];

/** Cómo suena un texto: "Kasajistan", "Cazajistán" y "Kazajistán" dan lo mismo. Conserva los espacios. */
export const sonido = (texto: string) =>
  SONIDOS.reduce((resultado, [patron, cambio]) => resultado.replace(patron, cambio), normalizar(texto));

/** Cuántos errores de dedo hay entre dos textos (letra de más, de menos, cambiada o intercambiada). */
export function erroresEntre(a: string, b: string): number {
  const filas = [Array.from({ length: b.length + 1 }, (_, j) => j)];
  for (let i = 1; i <= a.length; i++) {
    filas[i] = [i];
    for (let j = 1; j <= b.length; j++) {
      const cambio = a[i - 1] === b[j - 1] ? 0 : 1;
      filas[i][j] = Math.min(filas[i - 1][j] + 1, filas[i][j - 1] + 1, filas[i - 1][j - 1] + cambio);
      const intercambio = i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1];
      if (intercambio) filas[i][j] = Math.min(filas[i][j], filas[i - 2][j - 2] + 1);
    }
  }
  return filas[a.length][b.length];
}

/** Errores que se perdonan según lo largo de lo escrito. */
export const erroresPermitidos = (texto: string) => (texto.length <= 3 ? 0 : texto.length <= 6 ? 1 : 2);
