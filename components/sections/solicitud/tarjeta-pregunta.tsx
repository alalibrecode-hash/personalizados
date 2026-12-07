import { useState } from "react";
import { Campo } from "@/components/ui/campo";
import type { Recomendacion } from "@/domain/actividad";
import type { Fechas } from "@/domain/fechas";
import { agregadas, avisoDe, type Pregunta, type Solicitud } from "@/domain/solicitud";
import { BuscadorPaises } from "./buscador-paises";
import { GrupoOpciones } from "./grupo-opciones";
import { RespuestaAbierta } from "./respuesta-abierta";
import { SelectorCiudades } from "./selector-ciudades";
import { SelectorDias } from "./selector-dias";
import { SelectorFechas } from "./selector-fechas";

/** Cambios que puede hacer el usuario a su solicitud. */
export type Acciones = {
  alElegir: (pregunta: Pregunta, opcion: string) => void;
  alEscribir: (pregunta: Pregunta, texto: string) => void;
  alCambiarFechas: (fechas: Fechas) => void;
  alCambiarDias: (dias: number) => void;
};

type ControlProps = {
  pregunta: Pregunta;
  solicitud: Solicitud;
  /** Países y tipos de viaje elegidos. */
  paises: readonly string[];
  tipos: readonly string[];
  recomendaciones: readonly Recomendacion[];
  acciones: Acciones;
};

function Control({ pregunta, solicitud, paises, tipos, recomendaciones, acciones }: ControlProps) {
  const { otra, abierta, ciudades } = pregunta;
  const elegidas = solicitud.elegidas[pregunta.id] ?? [];
  const alElegir = (opcion: string) => acciones.alElegir(pregunta, opcion);

  if (pregunta.pideDias) {
    const { dias } = solicitud;
    return <SelectorDias dias={dias} unSoloPais={paises.length === 1} alCambiar={acciones.alCambiarDias} />;
  }
  if (ciudades) {
    return (
      <SelectorCiudades
        etiqueta={ciudades.etiqueta}
        tipos={tipos}
        paises={paises}
        elegidas={elegidas}
        alAlternar={alElegir}
      />
    );
  }
  if (abierta) {
    return (
      <RespuestaAbierta
        abierta={abierta}
        texto={solicitud.textos[pregunta.id] ?? ""}
        elegidas={elegidas}
        recomendaciones={recomendaciones}
        alElegir={alElegir}
        alEscribir={(texto) => acciones.alEscribir(pregunta, texto)}
      />
    );
  }
  const abierto = otra && elegidas.includes(otra.opcion) ? otra : null;
  return (
    <>
      <GrupoOpciones
        nombre={pregunta.id}
        opciones={pregunta.opciones}
        elegidas={elegidas}
        multiple={pregunta.multiple}
        alElegir={alElegir}
      />
      {abierto?.control === "paises" && (
        <BuscadorPaises
          etiqueta={abierto.etiqueta}
          omitir={elegidas}
          elegidos={agregadas(pregunta, elegidas)}
          alAlternar={alElegir}
        />
      )}
      {abierto?.control === "texto" && (
        <Campo etiqueta={abierto.etiqueta}>
          {(id) => (
            <input
              id={id}
              value={solicitud.textos[pregunta.id] ?? ""}
              onChange={(e) => acciones.alEscribir(pregunta, e.target.value)}
            />
          )}
        </Campo>
      )}
      {abierto?.control === "fechas" && (
        <SelectorFechas fechas={solicitud.fechas} alCambiar={acciones.alCambiarFechas} />
      )}
    </>
  );
}

type Props = ControlProps & { paso: number; total: number; alIr: (paso: number) => void };

/** Tarjeta de una pregunta, con puntos de avance y botones para moverse. */
export function TarjetaPregunta({ paso, total, alIr, ...control }: Props) {
  const { pregunta, solicitud } = control;
  const [intento, setIntento] = useState(false);
  const aviso = avisoDe(pregunta, solicitud);
  const ir = (destino: number) => {
    const bloqueado = destino > paso && aviso !== null;
    setIntento(bloqueado);
    if (!bloqueado) alIr(destino);
  };
  return (
    <div className="tarjeta-pregunta">
      <fieldset key={pregunta.id} className="tarjeta-pregunta__contenido">
        <legend>{pregunta.titulo}</legend>
        <p>{pregunta.ayuda}</p>
        <Control {...control} />
        <p role="alert" className="tarjeta-pregunta__aviso">
          {intento && aviso}
        </p>
      </fieldset>
      <div className="tarjeta-pregunta__pie">
        <p className="sr-only">{`Pregunta ${paso + 1} de ${total}`}</p>
        <div className="tarjeta-pregunta__puntos" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <span key={i} data-activo={i === paso} />
          ))}
        </div>
        <button type="button" className="boton-texto" disabled={paso === 0} onClick={() => ir(paso - 1)}>
          Atrás
        </button>
        <button type="button" className="boton-lleno" onClick={() => ir(paso + 1)}>
          {paso === total - 1 ? "Ver mi viaje" : "Continuar"}
        </button>
      </div>
    </div>
  );
}
