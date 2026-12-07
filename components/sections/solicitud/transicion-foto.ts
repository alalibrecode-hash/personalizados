import { gsap } from "gsap";

const CAMBIO_S = 0.9;
const ASENTAR_S = 1.4;
const ZOOM_INICIAL = 1.12;
const COMPLETA = "inset(0% 0% 0% 0%)";

type Transicion = { fotos: HTMLElement[]; anterior: number; actual: number; reducido: boolean };

/** Descubre la foto del paso actual sobre la anterior. Con movimiento reducido solo la sustituye. */
export function mostrarFoto({ fotos, anterior, actual, reducido }: Transicion) {
  gsap.killTweensOf(fotos);
  fotos.forEach((foto, i) =>
    gsap.set(foto, { autoAlpha: i === actual || i === anterior ? 1 : 0, zIndex: i === actual ? 1 : 0, clipPath: COMPLETA }),
  );
  if (reducido || anterior === actual) return;
  gsap.from(fotos[actual], {
    clipPath: actual > anterior ? "inset(100% 0% 0% 0%)" : "inset(0% 0% 100% 0%)",
    duration: CAMBIO_S,
    ease: "expo.out",
  });
  gsap.fromTo(
    fotos[actual].querySelector("img"),
    { scale: ZOOM_INICIAL },
    { scale: 1, duration: ASENTAR_S, ease: "expo.out", overwrite: true },
  );
}
