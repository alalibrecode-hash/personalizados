"use client";

import { gsap } from "gsap";
import { type ReactNode, useEffect, useRef } from "react";
import { cargaLista, portadaVisible } from "@/lib/avisos";
import { pideMenosMovimiento } from "@/lib/movimiento";
import { crearRuleta, ETIQUETA_ABRIR } from "./animacion-ruleta";

type Props = {
  tipos: readonly string[];
  /** Foto de la que está hecho el avión de papel. */
  foto: string;
  /** Banner principal: queda debajo y se descubre al terminar la ruleta. */
  children: ReactNode;
};

/**
 * Inicio de la página: una ruleta de tipos de viaje que se arma, gira sola, cae en el último y descubre el banner.
 * Sin JavaScript o con movimiento reducido no se muestra (ver globals.css) y se ve el banner directo.
 */
export function TiposViaje({ tipos, foto, children }: Props) {
  const seccion = useRef<HTMLElement>(null);
  const capa = useRef<HTMLDivElement>(null);
  const rueda = useRef<HTMLUListElement>(null);
  const fondo = useRef<HTMLCanvasElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const ruleta = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const [raiz, capaRuleta, lista, lienzoAvion] = [seccion.current, capa.current, rueda.current, lienzo.current];
    const lienzoFondo = fondo.current;
    if (!raiz || !capaRuleta || !lista || !lienzoAvion || !lienzoFondo) return;
    if (pideMenosMovimiento()) {
      portadaVisible.avisar();
      return;
    }

    let dejarDeEsperar = () => {};
    let activo = true;
    const ctx = gsap.context(() => {}, raiz);
    // Las medidas de las palabras dependen de la fuente.
    document.fonts.ready.then(() => {
      if (!activo) return;
      ctx.add(() => {
        const linea = crearRuleta({
          capa: capaRuleta,
          rueda: lista,
          palabras: [...lista.children] as HTMLElement[],
          acompanantes: [...raiz.querySelectorAll<HTMLElement>("[data-acompanante]")],
          fondo: lienzoFondo,
          lienzo: lienzoAvion,
          foto,
          alAbrir: portadaVisible.avisar,
        });
        dejarDeEsperar = cargaLista.alOcurrir(() => linea.play());
        ruleta.current = linea;
      });
    });

    return () => {
      activo = false;
      ruleta.current = null;
      dejarDeEsperar();
      ctx.revert();
    };
  }, [foto]);

  const saltar = () => {
    portadaVisible.avisar();
    ruleta.current?.play(ETIQUETA_ABRIR);
  };

  return (
    <section ref={seccion} className="tipos-viaje" aria-label="Tipos de viaje">
      <div ref={capa} className="tipos-viaje__capa">
        <canvas ref={fondo} className="lienzo-avion lienzo-estela" aria-hidden="true" />
        <svg className="tipos-viaje__flecha" viewBox="0 0 48 40" data-acompanante aria-hidden="true">
          <path d="M2 20h42M28 4l16 16-16 16" />
        </svg>
        <ul ref={rueda} className="tipos-viaje__rueda">
          {tipos.map((tipo) => (
            <li key={tipo}>{tipo}</li>
          ))}
        </ul>
        <button type="button" className="tipos-viaje__saltar" onClick={saltar} data-acompanante>
          Saltar
        </button>
      </div>
      <canvas ref={lienzo} className="lienzo-avion lienzo-avion--ruleta" aria-hidden="true" />
      {children}
    </section>
  );
}
