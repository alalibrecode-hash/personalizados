"use client";

import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import type { ContenidoPortada } from "@/domain/portada";
import { portadaVisible } from "@/lib/avisos";
import { pideMenosMovimiento } from "@/lib/movimiento";
import { FondoPortada } from "./fondo-portada";
import { encenderLinterna } from "./linterna-mapa";

/** Lo que se ve de fondo: la garza (con la linterna del mouse) o el mapa completo. */
type Vista = "garza" | "mapa";

/**
 * Banner principal: la garza azul sobre fondo claro, la frase (arriba a la derecha), el título, la descripción y el botón.
 * Donde pasa el mouse se descubre el mapa del mundo iluminado; con un clic el mapa ocupa todo el banner y el
 * botón de cambio regresa a la garza. Los textos y el menú siempre quedan encima.
 * Los textos están en el HTML desde el inicio (visibles sin JS); al descubrirse el banner se revelan
 * uno tras otro. Con movimiento reducido aparecen sin animación.
 */
export function Portada({ titulo, descripcion, frase, accion, fondo, cambioVista }: ContenidoPortada) {
  const seccion = useRef<HTMLElement>(null);
  const [vista, setVista] = useState<Vista>("garza");
  const alternarVista = () => setVista((actual) => (actual === "garza" ? "mapa" : "garza"));

  useEffect(() => {
    const raiz = seccion.current;
    if (!raiz) return;
    const apagarLinterna = encenderLinterna(raiz);
    // Un clic en el banner (fuera de enlaces y botones) muestra el mapa completo.
    const alHacerClic = (evento: MouseEvent) => {
      if (!(evento.target instanceof Element) || evento.target.closest("a, button")) return;
      setVista("mapa");
    };
    raiz.addEventListener("click", alHacerClic);
    return () => {
      apagarLinterna();
      raiz.removeEventListener("click", alHacerClic);
    };
  }, []);

  useEffect(() => {
    const raiz = seccion.current;
    if (!raiz || pideMenosMovimiento()) return;

    let dejarDeEsperar = () => {};
    const animacion = gsap.context(() => {
      const textos = raiz.querySelectorAll<HTMLElement>("[data-revelar]");
      gsap.set(textos, { autoAlpha: 0, y: 18, filter: "blur(10px)" });
      const linea = gsap.timeline({ paused: true }).to(
        textos,
        { autoAlpha: 1, y: 0, filter: "blur(0px)", duration: 1, stagger: 0.14, ease: "expo.out" },
        0.3,
      );
      dejarDeEsperar = portadaVisible.alOcurrir(() => linea.play());
    }, raiz);

    return () => {
      dejarDeEsperar();
      animacion.revert();
    };
  }, []);

  return (
    <section ref={seccion} className="portada" data-vista={vista} aria-labelledby="portada-titulo">
      <FondoPortada {...fondo} />
      <blockquote className="portada__frase" data-revelar>
        <p>“{frase}”</p>
      </blockquote>

      <div className="portada__texto">
        <h1 id="portada-titulo" className="portada__titulo" data-revelar>
          {titulo.destacado}{" "}
          <span className="portada__titulo-complemento">{titulo.complemento}</span>
        </h1>
        <p className="portada__descripcion" data-revelar>
          {descripcion}
        </p>
        <a
          className="portada__accion"
          href={accion.href}
          target="_blank"
          rel="noopener noreferrer"
          data-revelar
        >
          {accion.texto}
        </a>
      </div>

      <button type="button" className="portada__cambio" onClick={alternarVista}>
        {vista === "garza" ? cambioVista.aMapa : cambioVista.aFoto}
      </button>
    </section>
  );
}
