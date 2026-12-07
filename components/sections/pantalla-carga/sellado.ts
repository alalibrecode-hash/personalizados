import { gsap } from "gsap";

const GOLPE_S = 0.24;
const ESCALA_INICIAL = 1.9;
/** Avance (0 a 1) al que ya se pegaron todos los sellos. */
const ULTIMO_SELLO = 0.95;

/**
 * Pega los sellos de la hoja conforme avanza la carga. Los de ambas mitades ([data-sello] con el mismo
 * número) caen a la vez, para que coincidan sobre el corte. Debe crearse dentro de un gsap.context.
 */
export function crearSellado(raiz: HTMLElement, total: number, reducido: boolean) {
  let pegados = 0;

  const pegar = (numero: number) => {
    const copias = raiz.querySelectorAll<HTMLElement>(`:not([data-omitido]) > [data-sello="${numero}"]`);
    if (copias.length === 0) return;
    if (reducido) {
      gsap.set(copias, { autoAlpha: 1 });
      return;
    }
    gsap.fromTo(
      copias,
      { autoAlpha: 0, scale: ESCALA_INICIAL },
      { autoAlpha: 1, scale: 1, duration: GOLPE_S, ease: "power3.in" },
    );
  };

  return (avance: number) => {
    const deben = Math.min(total, Math.ceil((avance / ULTIMO_SELLO) * total));
    while (pegados < deben) pegar(pegados++);
  };
}
