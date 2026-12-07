import { type Coordenada, type Ruta } from "@/domain/ruta";
import { caminoCurvo, LIENZOS, type Punto, ubicarEnMapa } from "@/lib/mapa-ruta";

/** Espacio entre el punto y su nombre, y cuánto baja el texto para quedar centrado. */
const AIRE_NOMBRE = 14;
const CENTRAR_TEXTO = 5;

const NOMBRE_ABAJO = 28;
const NOMBRE_ARRIBA = -16;

type LugarNombre = { dx: number; dy: number; ancla: "start" | "middle" | "end" };

/** El nombre va del lado por donde no pasa la línea: a un costado o, si pasa por los dos, arriba o abajo. */
function lugarDelNombre(puntos: readonly Punto[], i: number): LugarNombre {
  const { x, y } = puntos[i];
  const vecinos = [puntos[i - 1], puntos[i + 1]].filter(Boolean);
  const aLaIzquierda = vecinos.filter((p) => p.x < x).length;
  if (aLaIzquierda === 1 && vecinos.length === 2) {
    const alturaVecinos = (vecinos[0].y + vecinos[1].y) / 2;
    return { dx: 0, dy: alturaVecinos < y ? NOMBRE_ABAJO : NOMBRE_ARRIBA, ancla: "middle" };
  }
  return aLaIzquierda > 0
    ? { dx: AIRE_NOMBRE, dy: CENTRAR_TEXTO, ancla: "start" }
    : { dx: -AIRE_NOMBRE, dy: CENTRAR_TEXTO, ancla: "end" };
}

/** Ruta en puntos: ciudades unidas por una línea curva. */
export function MapaRuta({ pais, ciudades, forma }: Ruta & { forma: keyof typeof LIENZOS }) {
  const lienzo = LIENZOS[forma];
  const conLugar = ciudades.filter((c): c is typeof c & { coord: Coordenada } => c.coord !== null);
  const puntos = ubicarEnMapa(
    conLugar.map((c) => c.coord),
    lienzo,
  );
  const camino = caminoCurvo(puntos);

  return (
    <svg
      className={`mapa-ruta mapa-ruta--${forma}`}
      viewBox={`0 0 ${lienzo.ancho} ${lienzo.alto}`}
      role="img"
      aria-label={`Ruta por ${pais}: ${ciudades.map((c) => c.nombre).join(", ")}`}
    >
      <path key={camino} className="mapa-ruta__camino" d={camino} pathLength={1} />
      {conLugar.map(({ nombre }, i) => {
        const { x, y } = puntos[i];
        const { dx, dy, ancla } = lugarDelNombre(puntos, i);
        return (
          <g key={nombre}>
            <circle cx={x} cy={y} r="6" />
            <text x={x + dx} y={y + dy} textAnchor={ancla}>
              {nombre}
            </text>
          </g>
        );
      })}
    </svg>
  );
}
