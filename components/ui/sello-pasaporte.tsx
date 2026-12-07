import { useId } from "react";
import type { FormaSello, MotivoSello, Sello } from "@/domain/sello";
import { FILTRO_TINTA } from "./filtro-tinta";

/** Marco de cada forma, en un lienzo de 200×200: borde exterior e interior. */
const MARCOS: Record<FormaSello, { exterior: string; interior: string }> = {
  circulo: {
    exterior: "M100 6a94 94 0 1 1 0 188a94 94 0 1 1 0-188z",
    interior: "M100 16a84 84 0 1 1 0 168a84 84 0 1 1 0-168z",
  },
  rectangulo: {
    exterior: "M10 38h180v124H10z",
    interior: "M18 46h164v108H18z",
  },
  ovalo: {
    exterior: "M100 34c54 0 95 29 95 66s-41 66-95 66S5 137 5 100s41-66 95-66z",
    interior: "M100 43c48 0 86 25 86 57s-38 57-86 57-86-25-86-57 38-57 86-57z",
  },
  hexagono: {
    exterior: "M52 22h96l46 78-46 78H52L6 100z",
    interior: "M57 31h86l41 69-41 69H57l-41-69z",
  },
  triangulo: {
    exterior: "M100 8l94 168H6z",
    interior: "M100 27l79 140H21z",
  },
};

/** Alturas (y) del motivo, el país y el movimiento, y ancho útil para el texto del país. */
const COMPOSICION: Record<FormaSello, { motivo: number; pais: number; pie: number; ancho: number }> = {
  circulo: { motivo: 58, pais: 118, pie: 146, ancho: 146 },
  rectangulo: { motivo: 74, pais: 124, pie: 146, ancho: 150 },
  ovalo: { motivo: 68, pais: 116, pie: 138, ancho: 144 },
  hexagono: { motivo: 62, pais: 118, pie: 146, ancho: 142 },
  triangulo: { motivo: 84, pais: 138, pie: 159, ancho: 92 },
};

/** Dibujos de una tinta, centrados en (0, 0) y de unos 40 de alto. */
const MOTIVOS: Record<MotivoSello, string> = {
  avion: "M0-20c3 0 4 5 4 10v5l20 12v5L4 6v9l6 5v4L0 21l-10 3v-4l6-5V6l-20 6V7L-4-5v-5c0-5 1-10 4-10z",
  pagoda: "M0-22l5 6h13l-5 6H-13l-5-6h13zM-9-8H9v5h14l-6 7H-17l-6-7h14zM-12 6h24v14H4V11h-8v9h-8z",
  piramide: "M-7-20H7v7h7v8h7v8h7v8h5v9H-33v-9h5V3h7v-8h7v-8h7z",
  templo: "M0-22L26-8v5H-26v-5zM-22 0h7v15h-7zM-9 0h7v15h-7zM4 0h7v15H4zM17 0h7v15h-7zM-27 17h54v5H-27z",
  montana: "M-30 20L-8-18-1-6 5-14 30 20zM-8-9l-7 13 5-2 4 4 3-7z",
  domo: "M0-24l2 6c10 4 16 11 16 18H-18c0-7 6-14 16-18zM-20 3h40v5h-40zM-18 11h8v10h-8zM-4 11h8v10h-8zM10 11h8v10h-8z",
  palmera: "M2-8c8-10 18-9 24-2-8-1-13 1-17 5 8 1 12 6 12 13-5-6-11-9-17-9 0 8 1 15 4 22h-9c1-8 2-15 1-22-6 0-11 4-14 10-2-8 2-14 9-16-6-3-12-3-18 1 2-10 14-14 22-4z",
};

const TAMANO_PAIS_MAX = 32;
/** Ancho medio de una letra mayúscula de League Spartan, en fracción del tamaño. */
const ANCHO_LETRA = 0.72;

const tamanoPais = (pais: string, ancho: number) =>
  Math.min(TAMANO_PAIS_MAX, ancho / (pais.length * ANCHO_LETRA));

/** Sello de un país: marco doble, dibujo, nombre y entrada o salida, con textura de tinta. */
export function SelloPasaporte({ pais, movimiento, forma, tinta, motivo }: Sello) {
  const marco = MARCOS[forma];
  const c = COMPOSICION[forma];
  return (
    <svg
      viewBox="0 0 200 200"
      className="sello"
      style={{ color: `var(--color-sello-${tinta})`, filter: FILTRO_TINTA }}
      aria-hidden="true"
    >
      <path d={marco.exterior} fill="none" stroke="currentColor" strokeWidth="5" />
      <path d={marco.interior} fill="none" stroke="currentColor" strokeWidth="2" />
      <path d={MOTIVOS[motivo]} transform={`translate(100 ${c.motivo})`} fill="currentColor" fillRule="evenodd" />
      <text x="100" y={c.pais} fontSize={tamanoPais(pais, c.ancho)}>
        {pais}
      </text>
      <text x="100" y={c.pie} fontSize="13" letterSpacing="2">
        {movimiento}
      </text>
    </svg>
  );
}

type AnilloProps = { arriba: string; abajo: string };

/** Sello redondo con el centro vacío y el texto en la orilla (va alrededor del logo). */
export function SelloAnillo({ arriba, abajo }: AnilloProps) {
  const id = useId();
  return (
    <svg
      viewBox="0 0 200 200"
      className="sello"
      style={{ color: "var(--color-sello-rojo)", filter: FILTRO_TINTA }}
      aria-hidden="true"
    >
      <defs>
        <path id={`${id}-arriba`} d="M20 100a80 80 0 0 1 160 0" />
        <path id={`${id}-abajo`} d="M11 100a89 89 0 0 0 178 0" />
      </defs>
      <circle cx="100" cy="100" r="97" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="100" cy="100" r="74" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <text fontSize="13" letterSpacing="3">
        <textPath href={`#${id}-arriba`} startOffset="50%">
          {arriba}
        </textPath>
      </text>
      <text fontSize="12" letterSpacing="1.5">
        <textPath href={`#${id}-abajo`} startOffset="50%">
          {abajo}
        </textPath>
      </text>
    </svg>
  );
}
