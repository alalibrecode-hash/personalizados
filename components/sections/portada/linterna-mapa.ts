import { gsap } from "gsap";
import { pideMenosMovimiento } from "@/lib/movimiento";

/** Pantallas sin puntero que flote (celulares y tabletas): ahí la linterna se mueve sola. */
const SIN_PUNTERO = "(hover: none)";

/** Zona por la que pasea la linterna automática, en % del banner (lejos de los bordes). */
const PASEO = { x: [12, 88], y: [22, 78] } as const;
/** Segundos que tarda en ir de un punto al siguiente. */
const TRAMO = { min: 2.6, max: 4.2 } as const;

const ponerPosicion = (seccion: HTMLElement, x: string, y: string) => {
  seccion.style.setProperty("--linterna-x", x);
  seccion.style.setProperty("--linterna-y", y);
};

/**
 * Linterna del banner: mientras el puntero está sobre la sección, mueve las variables --linterna-x y
 * --linterna-y a su posición y marca data-linterna; el CSS abre ahí un círculo que deja ver el mapa.
 * En pantallas táctiles no hay puntero: la linterna recorre el mapa sola (ver recorrerMapa).
 * Devuelve la función que la apaga.
 */
export function encenderLinterna(seccion: HTMLElement): () => void {
  if (window.matchMedia(SIN_PUNTERO).matches) return recorrerMapa(seccion);

  let cuadro = 0;
  let ultimo: PointerEvent | null = null;

  const mover = () => {
    cuadro = 0;
    if (!ultimo) return;
    const caja = seccion.getBoundingClientRect();
    ponerPosicion(seccion, `${ultimo.clientX - caja.left}px`, `${ultimo.clientY - caja.top}px`);
  };

  const alMover = (evento: PointerEvent) => {
    ultimo = evento;
    seccion.dataset.linterna = "true";
    // Una actualización por cuadro, aunque el mouse mande muchos eventos.
    if (!cuadro) cuadro = requestAnimationFrame(mover);
  };
  const alSalir = () => {
    seccion.dataset.linterna = "false";
  };

  seccion.addEventListener("pointermove", alMover);
  seccion.addEventListener("pointerleave", alSalir);
  return () => {
    cancelAnimationFrame(cuadro);
    seccion.removeEventListener("pointermove", alMover);
    seccion.removeEventListener("pointerleave", alSalir);
  };
}

/**
 * Recorrido automático: la linterna pasea entre puntos al azar del mapa, sin fin. Se pausa cuando el banner
 * sale de la pantalla (no gasta batería) y no corre si la persona pidió menos movimiento.
 */
function recorrerMapa(seccion: HTMLElement): () => void {
  if (pideMenosMovimiento()) return () => {};

  const posicion = { x: 50, y: 50 };
  const azar = gsap.utils.random;
  let tramo: gsap.core.Tween | undefined;

  const contexto = gsap.context(() => {
    const siguiente = () => {
      tramo = gsap.to(posicion, {
        x: azar(PASEO.x[0], PASEO.x[1]),
        y: azar(PASEO.y[0], PASEO.y[1]),
        duration: azar(TRAMO.min, TRAMO.max),
        ease: "sine.inOut",
        onUpdate: () => ponerPosicion(seccion, `${posicion.x}%`, `${posicion.y}%`),
        onComplete: siguiente,
      });
    };
    ponerPosicion(seccion, `${posicion.x}%`, `${posicion.y}%`);
    seccion.dataset.linterna = "true";
    siguiente();
  }, seccion);

  const vigia = new IntersectionObserver(([entrada]) => {
    if (entrada.isIntersecting) tramo?.resume();
    else tramo?.pause();
  });
  vigia.observe(seccion);

  return () => {
    vigia.disconnect();
    // Los tramos nacen en onComplete, fuera del contexto: el que esté corriendo se detiene a mano.
    tramo?.kill();
    contexto.revert();
    seccion.dataset.linterna = "false";
  };
}
