import { useMemo } from "react";
import { Buscador } from "@/components/ui/buscador";
import { claveCiudad, porTipos } from "@/domain/ruta";
import { crearBuscador, type Sugerencia } from "@/lib/buscador";
import { Recomendaciones } from "./recomendaciones";
import { usePaises } from "./use-paises";

/** Ciudades que se recomiendan por país. */
const RECOMENDADAS = 6;

type Props = {
  etiqueta: string;
  tipos: readonly string[];
  paises: readonly string[];
  elegidas: readonly string[];
  alAlternar: (ciudad: string) => void;
};

/** Ciudades recomendadas de cada país y un buscador para agregar otras. Si no está en la lista, deja agregarla como la escribieron. */
export function SelectorCiudades({ etiqueta, tipos, paises, elegidas, alAlternar }: Props) {
  const datos = usePaises(paises);
  const buscarCiudades = useMemo(
    () =>
      crearBuscador(
        (datos ?? []).flatMap(({ pais, sugeridas, buscables }) =>
          [...sugeridas, ...buscables].map(({ nombre, actividades }) => ({
            valor: claveCiudad(nombre, pais),
            nombre,
            detalle: pais,
            lugares: actividades,
          })),
        ),
      ),
    [datos],
  );

  const buscar = (texto: string): Sugerencia[] => {
    const encontradas = buscarCiudades(texto, elegidas);
    const escrita = texto.trim();
    if (encontradas.length > 0 || escrita.length < 3) return encontradas;
    return paises.map((pais) => ({ valor: claveCiudad(escrita, pais), nombre: escrita, pista: `Agregar en ${pais}` }));
  };

  const grupos = (datos ?? []).map(({ pais, sugeridas }) => {
    const opciones = porTipos(sugeridas, tipos)
      .slice(0, RECOMENDADAS)
      .map((c) => c.nombre);
    return { pais, opciones, elegidas: opciones.filter((o) => elegidas.includes(claveCiudad(o, pais))) };
  });
  const recomendadas = grupos.flatMap(({ pais, opciones }) => opciones.map((o) => claveCiudad(o, pais)));

  return (
    <div className="selector-ciudades">
      <Recomendaciones grupos={grupos} alElegir={(ciudad, pais) => alAlternar(claveCiudad(ciudad, pais))} />
      <Buscador
        etiqueta={etiqueta}
        ejemplo="Escribe una ciudad"
        vacio={datos ? "Sigue escribiendo…" : "Cargando ciudades…"}
        elegidos={elegidas.filter((e) => !recomendadas.includes(e))}
        buscar={buscar}
        alAlternar={alAlternar}
      />
    </div>
  );
}
