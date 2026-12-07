/** Aire entre el sello redondo del centro y los demás, en px. */
const MARGEN_CENTRO = 8;
/** Radio de un sello respecto a la mitad de su ancho: alcanza sus esquinas aunque esté girado. */
const RADIO_CON_ESQUINAS = 1.15;

export type Mitad = "superior" | "inferior";

/**
 * Acomoda los sellos de una hoja ya medida: los que tocarían el sello del centro se recorren hacia afuera, y
 * se omiten (data-omitido) los que no se alcanzan a ver en esta mitad de la diagonal.
 */
export function acomodarSellos(hoja: HTMLElement, mitad: Mitad) {
  const { offsetWidth: ancho, offsetHeight: alto } = hoja;
  const centro = hoja.querySelector<HTMLElement>("[data-centro]");
  const radioCentro = (centro?.offsetWidth ?? 0) / 2 + MARGEN_CENTRO;
  const lado = mitad === "superior" ? -1 : 1;

  hoja.querySelectorAll<HTMLElement>("[data-colocado]").forEach((sello) => {
    const radio = (sello.offsetWidth / 2) * RADIO_CON_ESQUINAS;
    const x = sello.offsetLeft - ancho / 2;
    const y = sello.offsetTop - alto / 2;
    const distancia = Math.hypot(x, y) || 1;
    const empuje = Math.max(1, (radioCentro + radio) / distancia);
    sello.style.setProperty("--dx", `${x * (empuje - 1)}px`);
    sello.style.setProperty("--dy", `${y * (empuje - 1)}px`);

    // Distancia con signo del sello a la diagonal (negativa: mitad superior).
    const aDiagonal = ((x * alto + y * ancho) * empuje) / Math.hypot(ancho, alto);
    sello.toggleAttribute("data-omitido", aDiagonal * lado < -radio);
  });
}
