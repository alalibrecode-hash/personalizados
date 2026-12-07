"use client";

import Image from "next/image";
import { LogoCarga } from "./logo-carga";
import { useCarga } from "./use-carga";

/**
 * Pantalla de carga de vidrio partida en diagonal: plateada arriba a la izquierda y azul abajo a la derecha,
 * con una foto atrás.
 * La orilla blanca de la garza se dibuja al centro y brilla; al llegar a 100% la pantalla completa se abre y
 * se vuelve un avión de papel que sale volando.
 */
export function CargaVidrio({ foto }: { foto: string }) {
  const { fuera, raiz, fondo, lienzo, superior, inferior, porcentaje } = useCarga();
  if (fuera) return null;

  return (
    <div ref={raiz} className="pantalla-carga carga-vidrio" role="status" aria-label="Cargando">
      <div ref={fondo} className="carga-vidrio__fondo">
        <Image src={foto} alt="" fill unoptimized preload className="object-cover" />
      </div>
      <div ref={superior} className="pantalla-carga__mitad pantalla-carga__mitad--superior">
        <LogoCarga />
        <svg className="carga-vidrio__filo" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <line x1="100" y1="0" x2="0" y2="100" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
      <div ref={inferior} className="pantalla-carga__mitad pantalla-carga__mitad--inferior">
        <LogoCarga claro />
        <p ref={porcentaje} className="pantalla-carga__porcentaje">
          0%
        </p>
      </div>
      <canvas ref={lienzo} className="lienzo-avion" aria-hidden="true" />
    </div>
  );
}
