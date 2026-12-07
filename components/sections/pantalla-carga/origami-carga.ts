import { gsap } from "gsap";
import { AVION, balanceo, largoAvion, medirPapel } from "@/lib/avion";
import { crearPapel } from "@/lib/papel-webgl";
import { crearTexturaCarga } from "@/lib/textura-carga";

/** Todo se encima para que se sienta un solo movimiento: cada paso es [empieza, dura] en segundos. */
const PASOS = {
  abrir: [0, 1.5],
  encoger: [0, 1.4],
  esquinas: [0.65, 1],
  orillas: [1.2, 1],
  alas: [1.8, 1.1],
  ladear: [0.9, 2],
  blanquear: [1.7, 1.1],
  volar: [2.5, 1.5],
} as const;
/** Antes de salir ya puede empezar lo que sigue. */
const DESPEGAR_S = 3.4;

type Origami = { lienzo: HTMLCanvasElement; imagen: HTMLImageElement; alDespegar: () => void };

const mezclar = (a: number, b: number, t: number) => a + (b - a) * t;

/**
 * La pantalla de carga completa se abre, se encoge con márgenes, se dobla en un avión de papel blanco y sale volando por la
 * esquina superior derecha. null si el navegador no puede dibujarlo.
 */
export function crearOrigami({ lienzo, imagen, alDespegar }: Origami): gsap.core.Timeline | null {
  const papel3d = crearPapel(lienzo);
  if (!papel3d) return null;
  const [w, h] = [lienzo.clientWidth, lienzo.clientHeight];
  const final = medirPapel(w, h);
  const escalaAvion = largoAvion(w) / final.ancho;
  const textura = crearTexturaCarga(imagen);
  const e = { abrir: 0, encoger: 0, esquinas: 0, orillas: 0, alas: 0, ladear: 0, blanquear: 0, volar: 0 };
  let impreso = "";

  const trayecto = [
    [w / 2, h / 2],
    [w * 0.62, h * 0.58],
    [w * 0.85, h * 0.56],
    [w * 1.25, -h * 0.3],
  ];
  const curva = (t: number, i: number) =>
    (1 - t) ** 3 * trayecto[0][i] +
    3 * (1 - t) ** 2 * t * trayecto[1][i] +
    3 * (1 - t) * t * t * trayecto[2][i] +
    t ** 3 * trayecto[3][i];

  const pintar = (tiempo: number) => {
    const papel = { ancho: mezclar(w, final.ancho, e.encoger), alto: mezclar(h, final.alto, e.encoger) };
    const clave = `${papel.ancho} ${papel.alto} ${e.abrir}`;
    if (clave !== impreso) {
      papel3d.ponerTextura(textura(papel, e.abrir * AVION.apertura));
      impreso = clave;
    }
    const t = e.volar;
    const [antes, despues] = [Math.max(0, t - 0.02), Math.min(1, t + 0.02)];
    const direccion = Math.atan2(curva(despues, 1) - curva(antes, 1), curva(despues, 0) - curva(antes, 0));
    const vaiven = balanceo(tiempo);
    const rumbo = direccion * Math.min(1, t * 5) + vaiven.rumbo * e.ladear;
    const giro = AVION.giro * e.ladear;
    const escala = mezclar(1, escalaAvion, e.ladear);
    const media = (papel.ancho / 2) * escala * Math.cos(giro);
    papel3d.pintar(
      papel,
      { esquinas: e.esquinas, orillas: e.orillas, alas: e.alas, onda: Math.min(1, e.encoger) * AVION.onda, tiempo },
      {
        x: curva(t, 0) + Math.cos(rumbo) * media,
        y: curva(t, 1) + Math.sin(rumbo) * media,
        rumbo,
        ladeo: AVION.ladeo * e.ladear + vaiven.ladeo * e.alas,
        giro,
        escala,
      },
      e.blanquear,
    );
  };

  pintar(0);
  const linea: gsap.core.Timeline = gsap.timeline({ onUpdate: () => pintar(linea.time()), onComplete: papel3d.cerrar });
  Object.entries(PASOS).forEach(([paso, [empieza, dura]]) => {
    linea.to(e, { [paso]: 1, duration: dura, ease: paso === "volar" ? "power2.in" : "sine.inOut" }, empieza);
  });
  return linea.call(alDespegar, undefined, DESPEGAR_S);
}
