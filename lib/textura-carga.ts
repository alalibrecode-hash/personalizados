import { ICONO_TRAZOS, ISOTIPO_VIEWBOX } from "@/components/ui/logo/logo-datos";
import type { Papel } from "./origami";

/** Lado más largo del dibujo, en px. */
const LADO_MAX = 1800;
/** Reducir y volver a agrandar la foto la desenfoca como el vidrio (sirve en todos los navegadores). */
const DESENFOQUE = 14;
/** Lo desenfocado se sale un poco de la hoja para que no se vea su orilla. */
const SANGRADO = 8;
const ENCIMADO = 2;
/** Ancho del logo: igual que --ancho-logo en globals.css. */
const LOGO = { min: 96, max: 132, fraccion: 0.18 } as const;
const GROSOR_ORILLA = 4;
const BRILLO_PX = 6;
/** Opacidad de cada vidrio, de arriba a abajo (ver .carga-vidrio en globals.css). */
const VIDRIO = { superior: [0.32, 0.18], inferior: [0.34, 0.5] } as const;
const FILO = { opacidad: 0.7, grosor: 1.5 } as const;

type Colores = { niebla: string; tinta: string; blanco: string };

const leerColores = (): Colores => {
  const estilo = getComputedStyle(document.documentElement);
  const color = (nombre: string) => estilo.getPropertyValue(`--color-${nombre}`).trim();
  return { niebla: color("niebla"), tinta: color("tinta"), blanco: color("blanco") };
};

const conOpacidad = (color: string, opacidad: number) =>
  `color-mix(in srgb, ${color} ${opacidad * 100}%, transparent)`;

function lienzoDe(ancho: number, alto: number) {
  const lienzo = document.createElement("canvas");
  Object.assign(lienzo, { width: Math.max(1, Math.round(ancho)), height: Math.max(1, Math.round(alto)) });
  return lienzo;
}

function cubrir(ctx: CanvasRenderingContext2D, imagen: HTMLImageElement, ancho: number, alto: number) {
  const escala = Math.max(ancho / imagen.naturalWidth, alto / imagen.naturalHeight);
  const [w, h] = [imagen.naturalWidth * escala, imagen.naturalHeight * escala];
  ctx.drawImage(imagen, (ancho - w) / 2, (alto - h) / 2, w, h);
}

function dibujarLogo(ctx: CanvasRenderingContext2D, { ancho, alto }: Papel, relleno: string, orilla: string) {
  const [x, y, w, h] = ISOTIPO_VIEWBOX.split(" ").map(Number);
  const escala = Math.min(LOGO.max, Math.max(LOGO.min, ancho * LOGO.fraccion)) / w;
  ctx.save();
  ctx.translate(ancho / 2, alto / 2);
  ctx.scale(escala, escala);
  ctx.translate(-x - w / 2, -y - h / 2);
  Object.assign(ctx, { fillStyle: relleno, strokeStyle: orilla, shadowColor: orilla, lineWidth: GROSOR_ORILLA });
  ICONO_TRAZOS.forEach((d) => {
    const trazo = new Path2D(d);
    ctx.shadowBlur = 0;
    ctx.fill(trazo);
    ctx.shadowBlur = BRILLO_PX;
    ctx.stroke(trazo);
  });
  ctx.restore();
}

/**
 * Dibuja la pantalla de carga completa (foto, los dos vidrios y el logo) para imprimirla en el papel.
 * `apertura` es cuánto se ha corrido cada vidrio hacia su esquina, en fracción de la hoja.
 */
export function crearTexturaCarga(imagen: HTMLImageElement) {
  const colores = leerColores();
  const lienzo = lienzoDe(1, 1);
  const chico = lienzoDe(1, 1);

  return (papel: Papel, apertura: number): HTMLCanvasElement => {
    const { ancho, alto } = papel;
    const escala = Math.min(window.devicePixelRatio || 1, LADO_MAX / Math.max(ancho, alto));
    Object.assign(lienzo, { width: Math.round(ancho * escala), height: Math.round(alto * escala) });
    Object.assign(chico, { width: Math.ceil(ancho / DESENFOQUE), height: Math.ceil(alto / DESENFOQUE) });
    const [ctx, ctxChico] = [lienzo.getContext("2d"), chico.getContext("2d")];
    if (!ctx || !ctxChico) return lienzo;
    ctxChico.imageSmoothingQuality = "high";
    cubrir(ctxChico, imagen, chico.width, chico.height);
    ctx.scale(escala, escala);
    ctx.imageSmoothingQuality = "high";
    cubrir(ctx, imagen, ancho, alto);

    const vidrio = (signo: 1 | -1, color: string, [arriba, abajo]: readonly [number, number], logo: string) => {
      const [dx, dy] = [ancho * apertura * signo, alto * apertura * signo];
      const esquina = signo < 0 ? [0, 0] : [ancho, alto];
      ctx.save();
      ctx.translate(dx, dy);
      ctx.beginPath();
      ctx.moveTo(esquina[0], esquina[1]);
      // El de arriba se encima para que no se note el corte antes de abrirse.
      const encima = signo < 0 ? ENCIMADO : 0;
      ctx.lineTo(ancho + encima, 0);
      ctx.lineTo(0, alto + encima);
      ctx.clip();
      // Lo desenfocado se queda quieto: es lo que se ve a través del vidrio.
      ctx.drawImage(chico, -dx - SANGRADO, -dy - SANGRADO, ancho + SANGRADO * 2, alto + SANGRADO * 2);
      const tono = ctx.createLinearGradient(0, 0, 0, alto);
      tono.addColorStop(0, conOpacidad(color, arriba));
      tono.addColorStop(1, conOpacidad(color, abajo));
      ctx.fillStyle = tono;
      ctx.fillRect(0, 0, ancho, alto);
      dibujarLogo(ctx, papel, logo, colores.blanco);
      ctx.globalAlpha = FILO.opacidad;
      Object.assign(ctx, { strokeStyle: colores.blanco, lineWidth: FILO.grosor });
      ctx.beginPath();
      ctx.moveTo(ancho, 0);
      ctx.lineTo(0, alto);
      ctx.stroke();
      ctx.restore();
    };
    vidrio(1, colores.tinta, VIDRIO.inferior, colores.blanco);
    vidrio(-1, colores.niebla, VIDRIO.superior, colores.tinta);
    return lienzo;
  };
}
