"use client";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";
import { useEffect } from "react";
import { portadaVisible } from "@/lib/avisos";
import { pideMenosMovimiento } from "@/lib/movimiento";

const MS_POR_SEGUNDO = 1000;

/** Scroll suave (Lenis) al mismo ritmo que GSAP. Espera a que se descubra el banner; con movimiento reducido no actúa. */
export function DesplazamientoSuave() {
  useEffect(() => {
    if (pideMenosMovimiento()) return;
    gsap.registerPlugin(ScrollTrigger);

    const lenis = new Lenis();
    const avanzar = (segundos: number) => lenis.raf(segundos * MS_POR_SEGUNDO);
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(avanzar);
    gsap.ticker.lagSmoothing(0);

    lenis.stop();
    const dejarDeEsperar = portadaVisible.alOcurrir(() => lenis.start());

    return () => {
      dejarDeEsperar();
      gsap.ticker.remove(avanzar);
      lenis.destroy();
    };
  }, []);

  return null;
}
