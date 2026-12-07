import { Campo } from "@/components/ui/campo";
import type { Recomendacion } from "@/domain/actividad";
import type { Pregunta } from "@/domain/solicitud";
import { Recomendaciones } from "./recomendaciones";

type Props = {
  abierta: NonNullable<Pregunta["abierta"]>;
  texto: string;
  elegidas: readonly string[];
  recomendaciones: readonly Recomendacion[];
  alElegir: (actividad: string) => void;
  alEscribir: (texto: string) => void;
};

/** Pregunta abierta: actividades recomendadas en los países elegidos y espacio para escribir. */
export function RespuestaAbierta({ abierta, texto, elegidas, recomendaciones, alElegir, alEscribir }: Props) {
  return (
    <div className="respuesta-abierta">
      <Recomendaciones
        grupos={recomendaciones.map(({ pais, actividades }) => ({ pais, opciones: actividades, elegidas }))}
        alElegir={alElegir}
      />
      <Campo etiqueta={abierta.etiqueta}>
        {(id) => (
          <textarea
            id={id}
            rows={3}
            placeholder={abierta.ejemplo}
            value={texto}
            onChange={(e) => alEscribir(e.target.value)}
          />
        )}
      </Campo>
    </div>
  );
}
