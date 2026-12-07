import type { Papel } from "./origami";

/** Avión de papel, igual en la pantalla de carga y en la ruleta (así se ve como el mismo). */
export const AVION = {
  /** Visto de lado y desde atrás: se ven las dos alas y la quilla. */
  ladeo: 0.8,
  giro: 0.6,
  /** Cuánto se corrió cada vidrio hacia su esquina (en fracción de la hoja). */
  apertura: 0.14,
  onda: 0.6,
} as const;

const LARGO = { pantalla: 200, movil: 125, movilHasta: 640 } as const;
/** La foto se encoge dejando margen por todos lados, con la proporción de un avión largo. */
const MARGEN = 0.84;
const PROPORCION = 1.21;

/** Hoja con la que se arma el avión. */
export function medirPapel(pantallaAncho: number, pantallaAlto: number): Papel {
  const ancho = Math.min(pantallaAncho * MARGEN, pantallaAlto * MARGEN * PROPORCION);
  return { ancho, alto: ancho / PROPORCION };
}

export const largoAvion = (pantallaAncho: number): number =>
  pantallaAncho < LARGO.movilHasta ? LARGO.movil : LARGO.pantalla;

/** Balanceo suave en el aire. */
export const balanceo = (tiempo: number) => ({
  ladeo: 0.1 * Math.sin(tiempo * 2.6),
  rumbo: 0.05 * Math.sin(tiempo * 2.1 + 1),
});
