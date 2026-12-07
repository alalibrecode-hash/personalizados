import { type CSSProperties, type ReactNode, useId } from "react";
import { SelloAnillo, SelloPasaporte } from "@/components/ui/sello-pasaporte";
import type { SelloColocado } from "./distribucion-sellos";

type EstiloSello = CSSProperties & { "--x": string; "--y": string; "--giro": string; "--escala": number };

/** Papel de seguridad: dos tramas de líneas onduladas, como las hojas de un pasaporte. */
function TramaPapel() {
  const id = useId();
  return (
    <svg className="hoja-pasaporte__trama" aria-hidden="true">
      <defs>
        <pattern id={`${id}-a`} width="120" height="14" patternUnits="userSpaceOnUse" patternTransform="rotate(-8)">
          <path d="M0 7q30-12 60 0t60 0" />
        </pattern>
        <pattern id={`${id}-b`} width="180" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(14)">
          <path d="M0 9q45 14 90 0t90 0" />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id}-a)`} />
      <rect width="100%" height="100%" fill={`url(#${id}-b)`} />
    </svg>
  );
}

type Props = {
  sellos: readonly SelloColocado[];
  /** Logo y porcentaje: van al centro, dentro del sello redondo. */
  children: ReactNode;
};

/** Hoja de pasaporte con sus sellos (ocultos hasta que se pegan; el 0 es el redondo del centro). */
export function HojaPasaporte({ sellos, children }: Props) {
  return (
    <div className="hoja-pasaporte">
      <TramaPapel />
      {sellos.map(({ sello, x, y, giro, escala }, i) => {
        const estilo: EstiloSello = { "--x": `${x}%`, "--y": `${y}%`, "--giro": `${giro}deg`, "--escala": escala };
        return (
          <div key={i} className="hoja-pasaporte__sello" style={estilo} data-colocado>
            <div className="hoja-pasaporte__golpe" data-sello={i + 1}>
              <SelloPasaporte {...sello} />
            </div>
          </div>
        );
      })}
      <div className="hoja-pasaporte__anillo" data-centro>
        <div className="hoja-pasaporte__golpe" data-sello={0}>
          <SelloAnillo arriba="ALA LIBRE" abajo="TUS ALAS, TU DESTINO" />
        </div>
      </div>
      {children}
    </div>
  );
}
