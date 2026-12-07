"use client";

import { gsap } from "gsap";
import Image from "next/image";
import { type ReactNode, useEffect, useRef, useState } from "react";
import type { Recomendacion } from "@/domain/actividad";
import type { Pregunta, Solicitud } from "@/domain/solicitud";
import { pideMenosMovimiento } from "@/lib/movimiento";
import { type Acciones, TarjetaPregunta } from "./tarjeta-pregunta";
import { mostrarFoto } from "./transicion-foto";

type Props = {
  titulo: string;
  descripcion: string;
  fotoFinal: string;
  preguntas: readonly Pregunta[];
  solicitud: Solicitud;
  /** Países y tipos de viaje elegidos. */
  paises: readonly string[];
  tipos: readonly string[];
  recomendaciones: readonly Recomendacion[];
  acciones: Acciones;
  /** Última hoja; recibe cómo volver a las preguntas. */
  hojaFinal: (alVolver: () => void) => ReactNode;
};

/** Preguntas sobre una foto a pantalla completa y, después de la última, la hoja final. Cambian solo con los botones. */
export function PreguntasViaje(props: Props) {
  const { titulo, descripcion, fotoFinal, preguntas, solicitud, paises, tipos, recomendaciones, acciones, hojaFinal } = props;
  const seccion = useRef<HTMLElement>(null);
  const anterior = useRef(0);
  const [paso, setPaso] = useState(0);
  const total = preguntas.length;
  const pregunta = preguntas.at(paso);

  useEffect(() => {
    const raiz = seccion.current;
    if (!raiz) return;
    const ctx = gsap.context(() => {
      const fotos = [...raiz.querySelectorAll<HTMLElement>("[data-foto]")];
      mostrarFoto({ fotos, anterior: anterior.current, actual: paso, reducido: pideMenosMovimiento() });
    }, raiz);
    // Las hojas miden distinto: al cambiar se regresa al inicio de la sección.
    if (paso !== anterior.current) raiz.scrollIntoView({ behavior: pideMenosMovimiento() ? "auto" : "smooth" });
    anterior.current = paso;
    return () => ctx.kill();
  }, [paso]);

  return (
    <section ref={seccion} className="preguntas" aria-labelledby="preguntas-titulo">
      {[...preguntas.map((p) => p.foto), fotoFinal].map((foto, i) => (
        <div key={foto} className={`preguntas__foto ${i === total ? "preguntas__foto--final" : ""}`} data-foto={i}>
          <Image src={foto} alt="" fill sizes="100vw" className="object-cover" />
        </div>
      ))}
      {pregunta ? (
        <>
          <div className="preguntas__texto">
            <h2 id="preguntas-titulo">{titulo}</h2>
            <p>{descripcion}</p>
          </div>
          <TarjetaPregunta {...{ pregunta, solicitud, paises, tipos, recomendaciones, acciones, paso, total }} alIr={setPaso} />
        </>
      ) : (
        hojaFinal(() => setPaso(total - 1))
      )}
    </section>
  );
}
