"use client";

import { gsap } from "gsap";
import { useMemo } from "react";
import { FiltroTinta } from "@/components/ui/filtro-tinta";
import type { Sello } from "@/domain/sello";
import { pideMenosMovimiento } from "@/lib/movimiento";
import { acomodarSellos, type Mitad } from "./acomodo-sellos";
import { distribuirSellos } from "./distribucion-sellos";
import { HojaPasaporte } from "./hoja-pasaporte";
import { LogoCarga } from "./logo-carga";
import { crearSellado } from "./sellado";
import { useCarga } from "./use-carga";

/** Acomoda los sellos de las dos hojas y devuelve la función que los pega conforme avanza la carga. */
function prepararSellos(raiz: HTMLElement) {
  raiz.querySelectorAll<HTMLElement>("[data-mitad]").forEach((hoja) => {
    acomodarSellos(hoja, hoja.dataset.mitad as Mitad);
  });
  const total = new Set(gsap.utils.toArray<HTMLElement>("[data-sello]", raiz).map((s) => s.dataset.sello)).size;
  return crearSellado(raiz, total, pideMenosMovimiento());
}

/**
 * Pantalla de carga guardada: hoja de pasaporte que se llena de sellos y se parte en diagonal.
 * Para usarla, en app/layout.tsx: <CargaSellos sellos={SELLOS} /> (de data/sellos) en lugar de <CargaVidrio />.
 */
export function CargaSellos({ sellos }: { sellos: readonly Sello[] }) {
  const collage = useMemo(() => distribuirSellos(sellos), [sellos]);
  const { fuera, raiz, superior, inferior, porcentaje } = useCarga(prepararSellos);
  if (fuera) return null;

  return (
    <div ref={raiz} className="pantalla-carga carga-sellos" role="status" aria-label="Cargando">
      <FiltroTinta />
      <div ref={superior} className="pantalla-carga__mitad pantalla-carga__mitad--superior" data-mitad="superior">
        <HojaPasaporte sellos={collage}>
          <LogoCarga conTinta />
        </HojaPasaporte>
      </div>
      <div ref={inferior} className="pantalla-carga__mitad pantalla-carga__mitad--inferior" data-mitad="inferior">
        <HojaPasaporte sellos={collage}>
          <LogoCarga conTinta />
          <p ref={porcentaje} className="pantalla-carga__porcentaje">
            0%
          </p>
        </HojaPasaporte>
      </div>
    </div>
  );
}
