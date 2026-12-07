import { gsap } from "gsap";
import { crearOrigami } from "./origami-carga";

const PAUSA_S = 0.25;
const SEPARACION_S = 1.15;
/** Cuánto se desplaza cada mitad (en % de la pantalla): con 56 su diagonal ya salió por la esquina. */
const DESPLAZAMIENTO = 56;
const DESVANECIDO_S = 0.45;
const REDUCIDO_S = 0.3;

/** El papel dibujado entra encima de la pantalla sin que se note el cambio. */
const RELEVO_S = 0.2;

/** Foto de atrás y lienzo donde la pantalla completa se vuelve avión. */
export type FondoCarga = { caja: HTMLElement; imagen: HTMLImageElement; lienzo: HTMLCanvasElement };

type Salida = {
  /** Mitad de arriba a la izquierda y mitad de abajo a la derecha. */
  superior: HTMLElement;
  inferior: HTMLElement;
  fondo: FondoCarga | null;
  reducido: boolean;
  /** Ya se puede mostrar lo que sigue. */
  alDescubrir: () => void;
  alTerminar: () => void;
};

/**
 * Salida de la pantalla de carga: si hay foto, la pantalla completa se abre mientras se dobla en un avión de papel
 * que sale volando; si no, cada mitad se va hacia su esquina. Con movimiento reducido, solo se desvanece. Debe
 * llamarse dentro de gsap.context.
 */
export function animarSalida({ superior, inferior, fondo, reducido, alDescubrir, alTerminar }: Salida) {
  const capas = [superior, inferior, ...(fondo ? [fondo.caja] : [])];
  if (reducido) {
    alDescubrir();
    gsap.to(capas, { autoAlpha: 0, duration: REDUCIDO_S, onComplete: alTerminar });
    return;
  }

  const origami = fondo?.imagen.naturalWidth ? crearOrigami({ ...fondo, alDespegar: alDescubrir }) : null;
  const linea = gsap.timeline({
    delay: PAUSA_S,
    onComplete: alTerminar,
    defaults: { duration: SEPARACION_S, ease: "power3.inOut" },
  });
  if (fondo && origami) {
    linea
      .from(fondo.lienzo, { autoAlpha: 0, duration: RELEVO_S, ease: "none" })
      .set(capas, { autoAlpha: 0 })
      .add(origami, RELEVO_S);
    return;
  }

  linea
    .to(superior, { xPercent: -DESPLAZAMIENTO, yPercent: -DESPLAZAMIENTO }, 0)
    .to(inferior, { xPercent: DESPLAZAMIENTO, yPercent: DESPLAZAMIENTO }, 0)
    .to([superior, inferior], { autoAlpha: 0, duration: DESVANECIDO_S, ease: "power1.in" }, SEPARACION_S - DESVANECIDO_S);
  if (fondo) linea.to(fondo.caja, { autoAlpha: 0 }, 0);
  linea.call(alDescubrir);
}
