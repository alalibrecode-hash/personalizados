/** Tipos de viaje de la ruleta, en orden: la flecha empieza en el primero y la ruleta se queda en el último. */
export const TIPOS_VIAJE: readonly string[] = [
  "Grupales",
  "Negocios",
  "Luna de miel",
  "Familia",
  "Aventura",
  "Cultura",
  "Amigos",
  "Gastronomía",
  "Aniversario",
  "Naturaleza",
  "A tu medida",
];

/** Ciudades por país según el ritmo de cada tipo de viaje: las parejas y familias se mueven menos que los aventureros. */
const CIUDADES_POR_TIPO: Readonly<Record<string, number>> = {
  Grupales: 4,
  Negocios: 2,
  "Luna de miel": 3,
  Familia: 3,
  Aventura: 5,
  Cultura: 5,
  Amigos: 4,
  Gastronomía: 4,
  Aniversario: 3,
  Naturaleza: 4,
};
const CIUDADES_SIN_TIPO = 4;

/** Ritmo de varios tipos elegidos: el promedio de sus ciudades por país. */
export function ciudadesSegunTipos(tipos: readonly string[]): number {
  const ritmos = tipos.flatMap((tipo) => CIUDADES_POR_TIPO[tipo] ?? []);
  if (ritmos.length === 0) return CIUDADES_SIN_TIPO;
  return Math.round(ritmos.reduce((suma, n) => suma + n, 0) / ritmos.length);
}
