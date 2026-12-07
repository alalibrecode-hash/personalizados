import { gsap } from "gsap";
import { useEffect, useRef, useState } from "react";
import { cargaLista } from "@/lib/avisos";
import { pideMenosMovimiento } from "@/lib/movimiento";
import { medirCarga } from "./progreso-carga";
import { animarSalida } from "./salida-carga";

/** Tope de seguridad: si algo se cuelga, la pantalla de carga se va igual. */
const MAX_MS = 15000;
/** Lo que tarda el dibujo en alcanzar el progreso real (evita saltos bruscos). */
const ALCANZAR_S = 0.9;

type AlAvanzar = (avance: number) => void;
/** Prepara lo que la pantalla anima conforme avanza; se llama una vez, ya montada. */
export type PrepararAvance = (raiz: HTMLElement) => AlAvanzar;

/**
 * Lógica común de las pantallas de carga: dura lo que tarda en cargar la página, publica el avance en la
 * variable CSS --avance (0 a 1) y en el porcentaje, y al terminar abre las dos mitades.
 */
export function useCarga(preparar?: PrepararAvance) {
  const [fuera, setFuera] = useState(false);
  const raiz = useRef<HTMLDivElement>(null);
  /** Opcionales: la foto de atrás y el lienzo donde se vuelve avión. */
  const fondo = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLCanvasElement>(null);
  const superior = useRef<HTMLDivElement>(null);
  const inferior = useRef<HTMLDivElement>(null);
  const porcentaje = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const [contenedor, arriba, abajo] = [raiz.current, superior.current, inferior.current];
    if (!contenedor || !arriba || !abajo) return;

    const reducido = pideMenosMovimiento();
    const estado = { avance: 0 };
    const ctx = gsap.context(() => {}, contenedor);
    const alAvanzar = preparar?.(contenedor);

    const pintar = () => {
      contenedor.style.setProperty("--avance", `${estado.avance}`);
      if (porcentaje.current) porcentaje.current.textContent = `${Math.round(estado.avance * 100)}%`;
      alAvanzar?.(estado.avance);
    };
    const salir = () => {
      contenedor.dataset.listo = "true";
      const imagen = fondo.current?.querySelector("img");
      const foto =
        fondo.current && imagen && lienzo.current
          ? { caja: fondo.current, imagen, lienzo: lienzo.current }
          : null;
      ctx.add(() =>
        animarSalida({
          superior: arriba,
          inferior: abajo,
          fondo: foto,
          reducido,
          alDescubrir: cargaLista.avisar,
          alTerminar: () => setFuera(true),
        }),
      );
    };
    const dejarDeMedir = medirCarga((progreso) => {
      ctx.add(() => {
        gsap.to(estado, {
          avance: progreso,
          duration: reducido ? 0 : ALCANZAR_S,
          ease: "power1.inOut",
          overwrite: true,
          onUpdate: () => ctx.add(pintar),
          onComplete: progreso === 1 ? salir : undefined,
        });
      });
    }, MAX_MS);

    return () => {
      dejarDeMedir();
      ctx.revert();
    };
  }, [preparar]);

  return { fuera, raiz, fondo, lienzo, superior, inferior, porcentaje };
}
