import type { Recomendacion } from "@/domain/actividad";
import { PAISES } from "./paises.generated";

/**
 * Actividades recomendadas para los países elegidos. Hoy son los lugares de cada país en el sitio principal;
 * cuando se conecte la base de datos de actividades por país, solo cambia esta función.
 */
export function recomendarActividades(paises: readonly string[]): Recomendacion[] {
  return PAISES.filter((p) => paises.includes(p.nombre)).map((p) => ({ pais: p.nombre, actividades: p.lugares }));
}
