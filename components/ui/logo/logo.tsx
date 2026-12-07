import type { SVGProps } from "react";
import {
  ICONO_TRANSFORM,
  ICONO_TRAZOS,
  ISOTIPO_VIEWBOX,
  PALABRA_TRAZOS,
} from "./logo-datos";

function TrazosIsotipo() {
  return ICONO_TRAZOS.map((d, i) => <path key={i} d={d} />);
}

/**
 * Relleno del logo completo (isotipo + "ALA LIBRE / PERSONALIZADOS"), para usar dentro de un SVG
 * con LOCKUP_VIEWBOX. Los colores salen de --logo-icono y --logo-texto (ver .logo en globals.css).
 */
export function LogoRelleno() {
  return (
    <>
      <g transform={ICONO_TRANSFORM} style={{ fill: "var(--logo-icono)" }}>
        <TrazosIsotipo />
      </g>
      <g style={{ fill: "var(--logo-texto)" }}>
        {PALABRA_TRAZOS.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
    </>
  );
}

type IsotipoProps = Omit<SVGProps<SVGSVGElement>, "viewBox" | "children"> & {
  /** Variante en blanco, para fondos oscuros. */
  claro?: boolean;
};

/** Isotipo de Ala Libre (la garza), sin letras. */
export function LogoIsotipo({ claro = false, className = "", ...props }: IsotipoProps) {
  return (
    <svg
      viewBox={ISOTIPO_VIEWBOX}
      role="img"
      aria-label="ALA MEDIDA"
      className={`logo ${claro ? "logo--claro" : ""} ${className}`}
      {...props}
    >
      <g style={{ fill: "var(--logo-icono)" }}>
        <TrazosIsotipo />
      </g>
    </svg>
  );
}
