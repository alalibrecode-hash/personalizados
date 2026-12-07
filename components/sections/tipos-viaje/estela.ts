import type { P2 } from "@/lib/origami";

/** Nubes que deja el avión: cada cuánto (px), cuántas a lo ancho y qué tan rápido crecen al quedar atrás. */
const CADA_PX = 12;
const CARRILES = 2;
const RADIO_INICIAL = 5;
const CRECER = 0.15;
const RADIO_MAX = 0.17;
/** Nubes alrededor del toque que abren el resto. */
const NUBES_TOQUE = 34;
/** Orillas encendidas de la estela: cuánto salen (px), opacidad y color. */
const ORILLAS = [
  { sale: 30, opacidad: 0.1, color: "--color-jade" },
  { sale: 20, opacidad: 0.18, color: "--color-jade" },
  { sale: 11, opacidad: 0.3, color: "--color-jade" },
  { sale: 5, opacidad: 0.35, color: "--color-niebla" },
] as const;
/** Se difumina en CSS, así que basta un lienzo chico. Sobresale de la pantalla (ver .lienzo-estela). */
const DENSIDAD = 0.35;

type Nube = { x: number; y: number; radio: number };
export type Trayecto = {
  toque: { x: number; y: number };
  /** Desde dónde arranca (negativo) y en qué lugar está a cierta distancia del toque. */
  inicio: number;
  lugar: (distancia: number) => P2;
  largo: number;
};

/** Número entre 0 y 1, siempre el mismo para cada semilla (la estela no tiembla entre cuadros). */
const azar = (semilla: number) => {
  const n = Math.sin(semilla * 127.1) * 43758.5453;
  return n - Math.floor(n);
};

/** Estela detrás del avión: angosta junto a la cola y más ancha entre más atrás. */
function nubesEstela({ inicio, lugar, largo }: Trayecto, distancia: number, alto: number): Nube[] {
  const cola = distancia - largo * 0.75;
  const total = Math.max(0, Math.floor((cola - inicio) / CADA_PX));
  return Array.from({ length: total * CARRILES }, (_, n) => {
    const avance = inicio + (Math.floor(n / CARRILES) + azar(n)) * CADA_PX;
    const atras = Math.max(0, cola - avance);
    const radio = Math.min(alto * RADIO_MAX, RADIO_INICIAL + atras * CRECER) * (0.75 + 0.25 * azar(n + 50));
    const [x, y] = lugar(avance);
    return { x: x + (azar(n + 90) - 0.5) * radio * 0.7, y: y + (azar(n + 130) - 0.5) * radio * 0.7, radio };
  });
}

/** Al tocar la letra sale una explosión de nubes que abre todo lo demás. */
function nubesToque({ toque }: Trayecto, apertura: number, radioCompleto: number): Nube[] {
  if (apertura <= 0) return [];
  const radio = apertura * radioCompleto;
  const alrededor = Array.from({ length: NUBES_TOQUE }, (_, n) => {
    const angulo = ((n + azar(n + 7) * 0.8) / NUBES_TOQUE) * Math.PI * 2;
    const lejos = radio * (0.7 + 0.3 * azar(n + 11));
    return {
      x: toque.x + Math.cos(angulo) * lejos,
      y: toque.y + Math.sin(angulo) * lejos,
      radio: radio * (0.24 + 0.22 * azar(n + 17)),
    };
  });
  return [{ ...toque, radio }, ...alrededor];
}

/** Fondo de la ruleta: se va abriendo por donde pasa el avión. */
export function crearEstela(lienzo: HTMLCanvasElement) {
  const ctx = lienzo.getContext("2d");
  const estilo = getComputedStyle(document.documentElement);
  const color = (nombre: string) => estilo.getPropertyValue(nombre).trim();
  const fondo = color("--color-tinta");
  const orillas = ORILLAS.map((o) => ({ ...o, color: color(o.color) }));

  return (trayecto: Trayecto, distancia: number, apertura: number) => {
    if (!ctx) return;
    const { clientWidth: w, clientHeight: h } = lienzo;
    const sobra = -lienzo.offsetLeft;
    const [pw, ph] = [Math.round(w * DENSIDAD), Math.round(h * DENSIDAD)];
    if (lienzo.width !== pw || lienzo.height !== ph) Object.assign(lienzo, { width: pw, height: ph });
    ctx.setTransform(pw / w, 0, 0, ph / h, (sobra * pw) / w, (sobra * ph) / h);
    const radioCompleto = Math.hypot(w, h) / 2 + Math.hypot(trayecto.toque.x - w / 2, trayecto.toque.y - h / 2);
    const nubes = [...nubesEstela(trayecto, distancia, h), ...nubesToque(trayecto, apertura, radioCompleto)];
    const pintar = (sale: number) => {
      ctx.beginPath();
      nubes.forEach(({ x, y, radio }) => {
        ctx.moveTo(x + radio + sale, y);
        ctx.arc(x, y, radio + sale, 0, Math.PI * 2);
      });
      ctx.fill();
    };

    ctx.globalCompositeOperation = "source-over";
    ctx.globalAlpha = 1;
    ctx.fillStyle = fondo;
    ctx.fillRect(-sobra, -sobra, w, h);
    orillas.forEach((orilla) => {
      ctx.globalAlpha = orilla.opacidad;
      ctx.fillStyle = orilla.color;
      pintar(orilla.sale);
    });
    ctx.globalAlpha = 1;
    ctx.globalCompositeOperation = "destination-out";
    pintar(0);
  };
}
