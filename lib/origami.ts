/** Geometría de una hoja que se dobla hasta volverse avión de papel. La punta queda en (ancho, alto / 2). */
export type P2 = readonly [number, number];
export type P3 = readonly [number, number, number];
export type Papel = { ancho: number; alto: number };

/** Estado de la hoja: avance de cada paso (0 a 1), cuánto ondea y el momento de la onda. */
export type Doblez = { esquinas: number; orillas: number; alas: number; onda: number; tiempo: number };

/** Pedazo de hoja que se mueve como una sola pieza; `uv` son sus vértices en la hoja sin doblar. */
export type Celda = {
  uv: readonly P2[];
  esquina: Linea | null;
  orilla: Linea | null;
  /** De qué lado del centro queda ya doblada. */
  signo: 1 | -1;
};

type Linea = { punto: P2; dir: P2 };
type EnProceso = Celda & { pos: readonly P2[] };

const ANGULO_ESQUINAS = Math.PI / 4;
const ANGULO_ORILLAS = Math.PI / 8;
/** Cuadrícula de la hoja: con más celdas se curva más suave. */
const COLUMNAS = 22;
const RENGLONES = 14;
/** Grosor entre capas, en fracción del ancho. */
const GROSOR = 0.003;
/** Cuánto se enrolla el papel mientras se dobla. */
const ENROLLADO = 0.9;
/** Alto de la quilla (en fracción del alto), qué tan cerrada queda y la inclinación de las alas. */
const QUILLA = 0.15;
const CIERRE_QUILLA = Math.PI * 0.38;
const ALAS_ARRIBA = 0.06;
/** Curvas del avión: alas abombadas y cola levantada. */
const CURVA_ALA = 0.22;
const CURVA_COLA = 0.025;
const CASI_CERO = 1e-6;

/** Distancia del punto a la línea (positiva: el lado que se dobla). */
const lado = (x: number, y: number, { punto, dir }: Linea) => dir[0] * (y - punto[1]) - dir[1] * (x - punto[0]);
const entre = (a: P2, b: P2, t: number): P2 => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const centro = (p: readonly P2[]): P2 => [
  p.reduce((s, q) => s + q[0], 0) / p.length,
  p.reduce((s, q) => s + q[1], 0) / p.length,
];

/** Parte de la celda que queda de un lado de la línea. */
function recortar(celda: EnProceso, linea: Linea, signo: 1 | -1): EnProceso | null {
  const uv: P2[] = [];
  const pos: P2[] = [];
  celda.pos.forEach((p, i) => {
    const j = (i + 1) % celda.pos.length;
    const q = celda.pos[j];
    const [a, b] = [lado(p[0], p[1], linea) * signo, lado(q[0], q[1], linea) * signo];
    if (a >= -CASI_CERO) {
      uv.push(celda.uv[i]);
      pos.push(p);
    }
    if ((a > CASI_CERO && b < -CASI_CERO) || (a < -CASI_CERO && b > CASI_CERO)) {
      uv.push(entre(celda.uv[i], celda.uv[j], a / (a - b)));
      pos.push(entre(p, q, a / (a - b)));
    }
  });
  return pos.length > 2 ? { ...celda, uv, pos } : null;
}

const partir = (celdas: readonly EnProceso[], linea: Linea): EnProceso[] =>
  celdas.flatMap((c) => [recortar(c, linea, 1), recortar(c, linea, -1)].filter((x): x is EnProceso => x !== null));

/** Las dos líneas simétricas que salen de la punta con un ángulo. */
function lineasDesdePunta({ ancho, alto }: Papel, angulo: number): Linea[] {
  const punto: P2 = [ancho, alto / 2];
  const [c, s] = [Math.cos(angulo), Math.sin(angulo)];
  return [
    { punto, dir: [-c, -s] },
    { punto, dir: [c, -s] },
  ];
}

const reflejar = ([x, y]: P2, linea: Linea): P2 => {
  const d = 2 * lado(x, y, linea);
  return [x + linea.dir[1] * d, y - linea.dir[0] * d];
};

/** Corta por las líneas, anota qué celdas se doblan en cada una y las deja dobladas. */
function marcar(celdas: readonly EnProceso[], lineas: readonly Linea[], paso: "esquina" | "orilla"): EnProceso[] {
  return lineas.reduce<readonly EnProceso[]>(partir, celdas).map((celda) => {
    const linea = lineas.find((l) => lado(...centro(celda.pos), l) > CASI_CERO);
    return linea ? { ...celda, [paso]: linea, pos: celda.pos.map((p) => reflejar(p, linea)) } : celda;
  });
}

function cuadricula({ ancho, alto }: Papel): EnProceso[] {
  return Array.from({ length: COLUMNAS * RENGLONES }, (_, n) => {
    const [x, y] = [n % COLUMNAS, Math.floor(n / COLUMNAS)];
    const [x0, x1] = [x, x + 1].map((i) => (i / COLUMNAS) * ancho);
    const [y0, y1] = [y, y + 1].map((i) => (i / RENGLONES) * alto);
    const uv: P2[] = [
      [x0, y0],
      [x1, y0],
      [x1, y1],
      [x0, y1],
    ];
    return { uv, pos: uv, esquina: null, orilla: null, signo: 1 };
  });
}

/** Corta la hoja por todos sus dobleces. */
export function cortarHoja(papel: Papel): readonly Celda[] {
  const { alto } = papel;
  const conEsquinas = marcar(cuadricula(papel), lineasDesdePunta(papel, ANGULO_ESQUINAS), "esquina");
  const conOrillas = marcar(conEsquinas, lineasDesdePunta(papel, ANGULO_ORILLAS), "orilla");
  const pliegues = [0, -QUILLA, QUILLA].map((y): Linea => ({ punto: [0, alto * (0.5 + y)], dir: [1, 0] }));
  return pliegues
    .reduce<readonly EnProceso[]>(partir, conOrillas)
    .map((celda) => ({ ...celda, signo: centro(celda.pos)[1] < alto / 2 ? -1 : 1 }));
}

/** Gira hacia atrás lo que está fuera de la línea, enrollándolo un poco a medio camino. */
function girar([x, y, z]: P3, linea: Linea, avance: number, largo: number, grosor: number): P3 {
  const d = lado(x, y, linea);
  const recto = avance * Math.PI;
  const angulo = recto - (ENROLLADO * Math.sin(recto) * d) / largo;
  const [cos, sen] = [Math.cos(angulo), Math.sin(angulo)];
  const corrido = d * cos + z * sen - d;
  return [x - linea.dir[1] * corrido, y + linea.dir[0] * corrido, z * cos - d * sen - grosor * avance];
}

/** Baja la quilla por el centro, levanta las alas y las curva. */
function levantarAlas([x, y, z]: P3, signo: 1 | -1, { ancho, alto }: Papel, { alas, onda, tiempo }: Doblez): P3 {
  const d = signo * (y - alto / 2);
  const quilla = alto * QUILLA;
  const cierre = alas * CIERRE_QUILLA;
  const [cosQ, senQ] = [Math.cos(cierre), Math.sin(cierre)];
  const atras = 1 - x / ancho;
  if (d <= quilla) {
    return [x, alto / 2 + signo * (d * cosQ - z * senQ), (d - quilla) * senQ + z * cosQ];
  }
  const ala = d - quilla;
  const subida = alas * (ALAS_ARRIBA - (CURVA_ALA * ala) / alto);
  const aleteo = alas * onda * Math.sin(tiempo * 5 + atras * 3 + signo * 0.4) * ala * 0.12;
  const cola = alas * CURVA_COLA * ancho * atras ** 3 * Math.min(1, ala / quilla);
  return [
    x,
    alto / 2 + signo * (quilla * cosQ + ala * Math.cos(subida)),
    ala * Math.sin(subida) + z + aleteo + cola,
  ];
}

/** Dónde queda un punto de la hoja. */
export function ubicar([x, y]: P2, celda: Celda, papel: Papel, doblez: Doblez): P3 {
  const { ancho, alto } = papel;
  const grosor = ancho * GROSOR;
  let p: P3 = [x, y, 0];
  if (celda.esquina) p = girar(p, celda.esquina, doblez.esquinas, alto, grosor);
  if (celda.orilla) p = girar(p, celda.orilla, doblez.orillas, alto, grosor * 2.5);
  // La hoja ondea como papel en el aire mientras aún no es avión.
  const libre = doblez.onda * (1 - doblez.alas) * ancho * 0.035;
  const ola = libre * Math.sin((p[0] / ancho) * 4 + (p[1] / alto) * 2 - doblez.tiempo * 4);
  return levantarAlas([p[0], p[1], p[2] + ola], celda.signo, papel, doblez);
}
