import type { Ciudad, Coordenada, DatosPais } from "@/domain/ruta";
import { recomendarActividades } from "./actividades";
import { PAISES } from "./paises.generated";

type Archivo = {
  sugeridas: (Ciudad & { coord: Coordenada })[];
  buscables: [nombre: string, lon: number, lat: number][];
};

export const esPais = (nombre: string) => PAISES.some((p) => p.nombre === nombre);

async function leerPais(pais: string): Promise<DatosPais> {
  const codigo = PAISES.find((p) => p.nombre === pais)?.codigo;
  const respuesta = await fetch(`/rutas/${codigo}.json`);
  if (!respuesta.ok) throw new Error(`No hay datos de ${pais}.`);
  const { sugeridas, buscables }: Archivo = await respuesta.json();
  return {
    pais,
    sugeridas,
    actividades: recomendarActividades([pais])[0]?.actividades ?? [],
    buscables: buscables.map(([nombre, lon, lat]) => ({ nombre, coord: [lon, lat], actividades: [], afinidad: {} })),
  };
}

const guardados = new Map<string, Promise<DatosPais>>();

/** Ciudades de un país. Cuando se conecte la base de datos del cotizador, solo cambia este archivo. */
export function obtenerPais(pais: string): Promise<DatosPais> {
  const guardado = guardados.get(pais);
  if (guardado) return guardado;
  const datos = leerPais(pais).catch((error) => {
    guardados.delete(pais);
    throw error;
  });
  guardados.set(pais, datos);
  return datos;
}
