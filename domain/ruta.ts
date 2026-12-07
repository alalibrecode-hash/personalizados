/** [longitud, latitud] */
export type Coordenada = readonly [number, number];

/** Qué tanto destaca una ciudad (0 a 3) para cada tipo de viaje; el que no aparece vale 0. */
export type Afinidad = Readonly<Partial<Record<string, number>>>;

export type Ciudad = {
  nombre: string;
  /** null si la escribió el usuario y no está en la lista (no se puede dibujar). */
  coord: Coordenada | null;
  actividades: readonly string[];
  afinidad: Afinidad;
  /** Cómo dicen los viajeros que se siente el lugar. */
  ambiente?: string;
};

export type DatosPais = {
  pais: string;
  /** Las más turísticas; la primera es a la que se llega. */
  sugeridas: readonly Ciudad[];
  /** Otras que se pueden elegir. */
  buscables: readonly Ciudad[];
  /** Actividades conocidas del país. */
  actividades: readonly string[];
};

export type Ruta = {
  pais: string;
  ciudades: readonly Ciudad[];
  /** Actividades del país, cuando sus ciudades todavía no tienen. */
  generales: readonly string[];
};

/** Identifica una actividad de una ciudad (hay nombres que se repiten, como "Catedral"). */
export const claveActividad = (lugar: string, actividad: string) => `${lugar} · ${actividad}`;

/** Desde estos días por país alcanza para una ciudad más. */
const DIAS_PARA_UNA_MAS = 15;
/** Menos de esto por ciudad se vuelve pura carretera. */
const DIAS_MIN_POR_CIUDAD = 2;
/** Hasta aquí se prueban todos los órdenes; con más sería lento. */
const MAX_PARA_ORDENAR = 7;

/** Ciudad elegida, como se guarda: "Kioto (Japón)". */
export const claveCiudad = (ciudad: string, pais: string) => `${ciudad} (${pais})`;
export const esDePais = (clave: string, pais: string) => clave.endsWith(` (${pais})`);

/** Reparte los días entre varias paradas, lo más parejo posible (las primeras reciben los que sobran). */
export const repartirDias = (dias: number, paradas: number): number[] =>
  Array.from({ length: paradas }, (_, i) => Math.floor(dias / paradas) + (i < dias % paradas ? 1 : 0));

const distancia = (a: Coordenada, b: Coordenada) =>
  Math.hypot((a[0] - b[0]) * Math.cos(((a[1] + b[1]) * Math.PI) / 360), a[1] - b[1]);

type Ubicada = Ciudad & { coord: Coordenada };
const estaUbicada = (c: Ciudad): c is Ubicada => c.coord !== null;

/** Orden que menos kilómetros recorre, empezando por la primera ciudad. */
function ordenar([primera, ...resto]: Ubicada[]): Ubicada[] {
  if (!primera || resto.length >= MAX_PARA_ORDENAR) return primera ? [primera, ...resto] : [];
  let mejor: Ubicada[] = resto;
  let menor = Infinity;
  const probar = (camino: Ubicada[], faltan: Ubicada[], total: number) => {
    if (total >= menor) return;
    if (faltan.length === 0) {
      menor = total;
      mejor = camino;
      return;
    }
    const ultima = camino.at(-1) ?? primera;
    faltan.forEach((c, i) =>
      probar([...camino, c], faltan.toSpliced(i, 1), total + distancia(ultima.coord, c.coord)),
    );
  };
  probar([], resto, 0);
  return [primera, ...mejor];
}

/**
 * Qué tan bien encaja una ciudad con los tipos de viaje elegidos. La afinidad va al cuadrado: una ciudad ideal
 * (3) pesa nueve veces más que una que apenas cumple (1).
 */
export const puntaje = (ciudad: Ciudad, tipos: readonly string[]) =>
  tipos.reduce((suma, tipo) => suma + (ciudad.afinidad[tipo] ?? 0) ** 2, 0);

/** Si ninguna ciudad conoce esos tipos (p. ej. "Otro motivo" o un país sin datos), no se filtra. */
const hayAfinidad = (ciudades: readonly Ciudad[], tipos: readonly string[]) =>
  ciudades.some((c) => puntaje(c, tipos) > 0);

/**
 * Las que encajan con los tipos de viaje elegidos, de mejor a peor (a igual puntaje, en su orden turístico).
 * Las que no tienen nada que ver se quedan fuera.
 */
export function porTipos(ciudades: readonly Ciudad[], tipos: readonly string[]): Ciudad[] {
  if (!hayAfinidad(ciudades, tipos)) return [...ciudades];
  return ciudades.filter((c) => puntaje(c, tipos) > 0).toSorted((x, y) => puntaje(y, tipos) - puntaje(x, tipos));
}

type Preferencias = {
  elegidas: readonly string[];
  tipos: readonly string[];
  dias: number;
  /** Cuántas ciudades pide el ritmo de los tipos de viaje elegidos. */
  ciudades: number;
};

/**
 * Ruta de un país: empieza siempre en la ciudad de llegada, sigue con las elegidas y se completa solo con las que
 * encajan con el tipo de viaje. Si no hay suficientes, la ruta queda más corta y con más días en cada una.
 */
export function armarRuta(datos: DatosPais, { elegidas, tipos, dias, ciudades: porRitmo }: Preferencias): Ruta {
  const { pais, sugeridas, buscables, actividades } = datos;
  const propias = elegidas
    .filter((clave) => esDePais(clave, pais))
    .map((clave): Ciudad => {
      const nombre = clave.slice(0, -claveCiudad("", pais).length);
      const conocida = [...sugeridas, ...buscables].find((c) => c.nombre === nombre);
      return conocida ?? { nombre, coord: null, actividades: [], afinidad: {} };
    });
  const fijas = [...new Set([...sugeridas.slice(0, 1), ...propias])];
  const extra = propias.length === 0 && dias >= DIAS_PARA_UNA_MAS ? 1 : 0;
  const meta = Math.min(porRitmo + extra, Math.max(1, Math.floor(dias / DIAS_MIN_POR_CIUDAD)));
  const relleno = porTipos(sugeridas, tipos).filter((c) => !fijas.includes(c));
  const ciudades = [...fijas, ...relleno.slice(0, Math.max(0, meta - fijas.filter(estaUbicada).length))];

  const generales = ciudades.some((c) => c.actividades.length > 0) ? [] : actividades;
  const ruta = [...ordenar(ciudades.filter(estaUbicada)), ...ciudades.filter((c) => !estaUbicada(c))];
  return { pais, ciudades: ruta, generales };
}

/** La ruta en una línea, con las actividades que no se quitaron: "Tokio (Templo Senso-ji) → Kioto". */
export function describirRuta({ pais, ciudades, generales }: Ruta, quitadas: readonly string[]): string {
  const conActividades = (lugar: string, actividades: readonly string[]) => {
    const quedan = actividades.filter((a) => !quitadas.includes(claveActividad(lugar, a)));
    return quedan.length > 0 ? `${lugar} (${quedan.join(", ")})` : lugar;
  };
  const ruta = ciudades.map((c) => conActividades(c.nombre, c.actividades)).join(" → ");
  return generales.length > 0 ? `${ruta}. ${conActividades(pais, generales)}` : ruta;
}
