import type { Coordenada } from "@/domain/ruta";

export type Punto = { x: number; y: number };

/** Lienzo del mapa: aire a los lados para los nombres y separación mínima para que no se encimen. */
export type Lienzo = { ancho: number; alto: number; margenX: number; margenY: number; separacion: Punto };

export const LIENZOS = {
  ancho: { ancho: 760, alto: 230, margenX: 150, margenY: 34, separacion: { x: 150, y: 36 } },
  alto: { ancho: 360, alto: 300, margenX: 120, margenY: 34, separacion: { x: 110, y: 36 } },
} as const satisfies Record<string, Lienzo>;
const VUELTAS_ACOMODO = 300;
/** Cuánto se abre cada tramo hacia un lado, en fracción de su largo. */
const VUELO = 0.16;
const VUELO_MAX = 26;

const acotar = (valor: number, min: number, max: number) => Math.min(max, Math.max(min, valor));
const escalar = (valores: number[], inicio: number, largo: number) => {
  const [min, max] = [Math.min(...valores), Math.max(...valores)];
  return valores.map((v) => inicio + (max > min ? (v - min) / (max - min) : 0.5) * largo);
};

/** Separa hacia arriba y abajo los puntos cuyos nombres quedarían encimados. */
function separar(puntos: Punto[], { alto, margenY, separacion }: Lienzo) {
  const mover = (p: Punto, y: number) => {
    p.y = acotar(p.y + y, margenY, alto - margenY);
  };
  for (let v = 0; v < VUELTAS_ACOMODO; v++) {
    puntos.forEach((p, i) =>
      puntos.slice(i + 1).forEach((q) => {
        const [arriba, abajo] = p.y <= q.y ? [p, q] : [q, p];
        const cerca = Math.abs(p.x - q.x) < separacion.x && abajo.y - arriba.y < separacion.y;
        if (!cerca) return;
        const empuje = (separacion.y - (abajo.y - arriba.y)) / 4 + 0.1;
        mover(arriba, -empuje);
        mover(abajo, empuje);
      }),
    );
  }
}

/** Lleva las coordenadas al mapa. */
export function ubicarEnMapa(coordenadas: readonly Coordenada[], lienzo: Lienzo): Punto[] {
  if (coordenadas.length === 0) return [];
  const [lon0, lat0] = coordenadas[0];
  const estrechar = Math.cos((lat0 * Math.PI) / 180);
  const xs = escalar(
    coordenadas.map(([lon]) => (((lon - lon0 + 540) % 360) - 180) * estrechar),
    lienzo.margenX,
    lienzo.ancho - lienzo.margenX * 2,
  );
  const ys = escalar(
    coordenadas.map(([, lat]) => -lat),
    lienzo.margenY,
    lienzo.alto - lienzo.margenY * 2,
  );
  const puntos = xs.map((x, i) => ({ x, y: ys[i] }));
  separar(puntos, lienzo);
  return puntos.map(({ x, y }) => ({ x: Math.round(x), y: Math.round(y) }));
}

/** Agrega a la mitad de cada tramo un punto desviado, alternando el lado, para que la línea ondule. */
function ondular(puntos: readonly Punto[]): Punto[] {
  return puntos.flatMap((p, i) => {
    if (i === 0) return [p];
    const a = puntos[i - 1];
    const [dx, dy] = [p.x - a.x, p.y - a.y];
    const largo = Math.hypot(dx, dy) || 1;
    const vuelo = Math.min(VUELO_MAX, largo * VUELO) * (i % 2 === 0 ? -1 : 1);
    return [{ x: (a.x + p.x) / 2 - (dy / largo) * vuelo, y: (a.y + p.y) / 2 + (dx / largo) * vuelo }, p];
  });
}

/** Camino SVG suave (Catmull-Rom) que pasa por todos los puntos. */
export function caminoCurvo(ciudades: readonly Punto[]): string {
  const p = ondular(ciudades);
  return p
    .map((punto, i) => {
      if (i === 0) return `M${punto.x} ${punto.y}`;
      const [antes, a, despues] = [p[i - 2] ?? p[i - 1], p[i - 1], p[i + 1] ?? punto];
      const c1 = `${a.x + (punto.x - antes.x) / 6} ${a.y + (punto.y - antes.y) / 6}`;
      const c2 = `${punto.x - (despues.x - a.x) / 6} ${punto.y - (despues.y - a.y) / 6}`;
      return `C${c1} ${c2} ${punto.x} ${punto.y}`;
    })
    .join("");
}
