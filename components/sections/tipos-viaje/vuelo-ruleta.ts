import { AVION, balanceo, largoAvion, medirPapel } from "@/lib/avion";
import type { P2 } from "@/lib/origami";
import { crearPapel } from "@/lib/papel-webgl";
import { crearTexturaCarga } from "@/lib/textura-carga";
import type { Trayecto } from "./estela";

const INCLINACION_MAX = 0.85;
/** Curva del vuelo: cuánto se desvía de la recta lejos del toque. */
const COMBA = 0.14;
/** Cada cuántos px de recorrido pasa un segundo de balanceo. */
const PX_POR_SEGUNDO = 700;

/** El mismo avión: entra por la esquina superior derecha, toca la palabra y sale por abajo a la izquierda. */
export function crearVuelo(lienzo: HTMLCanvasElement, foto: string, toque: Trayecto["toque"]) {
  const [w, h] = [lienzo.clientWidth, lienzo.clientHeight];
  const papel = medirPapel(w, h);
  const largo = largoAvion(w);
  const base = Math.PI - Math.min(INCLINACION_MAX, Math.atan2(h, w));
  const fuera = Math.hypot(w, h) / 2 + largo;
  const papel3d = crearPapel(lienzo);
  const imagen = new Image();
  imagen.onload = () => papel3d?.ponerTextura(crearTexturaCarga(imagen)(papel, AVION.apertura));
  imagen.src = foto;

  const lugar = (distancia: number): P2 => {
    const desvio = (COMBA * distancia ** 2) / fuera;
    return [
      toque.x + Math.cos(base) * distancia - Math.sin(base) * desvio,
      toque.y + Math.sin(base) * distancia + Math.cos(base) * desvio,
    ];
  };
  const trayecto: Trayecto = { toque, inicio: -fuera, lugar, largo };

  return {
    trayecto,
    fin: fuera,
    pintar(distancia: number) {
      const tiempo = distancia / PX_POR_SEGUNDO;
      const vaiven = balanceo(tiempo);
      const [x, y] = lugar(distancia);
      papel3d?.pintar(
        papel,
        { esquinas: 1, orillas: 1, alas: 1, onda: AVION.onda, tiempo },
        {
          x,
          y,
          rumbo: base + Math.atan((2 * COMBA * distancia) / fuera) + vaiven.rumbo,
          // Va hacia la izquierda: se ladea al revés para que la quilla siga abajo.
          ladeo: -(AVION.ladeo + vaiven.ladeo),
          giro: AVION.giro,
          escala: largo / papel.ancho,
        },
        1,
      );
    },
    cerrar: () => papel3d?.cerrar(),
  };
}
