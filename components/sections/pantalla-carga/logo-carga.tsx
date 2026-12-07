import type { CSSProperties } from "react";
import { FILTRO_TINTA } from "@/components/ui/filtro-tinta";
import { ICONO_TRAZOS, ISOTIPO_VIEWBOX } from "@/components/ui/logo/logo-datos";

/** Grosor de la orilla, en unidades del SVG original (500×500). */
const GROSOR_ORILLA = 4;

type EstiloTrazo = CSSProperties & { "--i": number };

type Props = {
  /** Relleno blanco, para la mitad azul. */
  claro?: boolean;
  /** Textura de sello. */
  conTinta?: boolean;
};

/**
 * Garza de carga: se dibuja su orilla y luego se rellena según --avance (ver .logo-carga en globals.css).
 * La orilla se queda encima del relleno.
 */
export function LogoCarga({ claro = false, conTinta = false }: Props) {
  return (
    <svg
      className={`logo logo-carga ${claro ? "logo--claro" : ""}`}
      style={conTinta ? { filter: FILTRO_TINTA } : undefined}
      viewBox={ISOTIPO_VIEWBOX}
      aria-hidden="true"
    >
      <g className="logo-carga__relleno">
        {ICONO_TRAZOS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g className="logo-carga__orilla" strokeLinecap="round" strokeLinejoin="round" strokeWidth={GROSOR_ORILLA}>
        {ICONO_TRAZOS.map((d, i) => (
          <path key={i} d={d} pathLength={1} style={{ "--i": i } as EstiloTrazo} />
        ))}
      </g>
    </svg>
  );
}
