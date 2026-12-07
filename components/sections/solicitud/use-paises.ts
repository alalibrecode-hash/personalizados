import { useEffect, useState } from "react";
import { obtenerPais } from "@/data/rutas";
import type { DatosPais } from "@/domain/ruta";

/** Ciudades de los países: null mientras cargan; vacío si no se pudieron cargar. */
export function usePaises(paises: readonly string[]): readonly DatosPais[] | null {
  const [datos, setDatos] = useState<readonly DatosPais[] | null>(null);
  const clave = paises.join("|");

  useEffect(() => {
    let activo = true;
    Promise.all(clave.split("|").filter(Boolean).map(obtenerPais))
      .catch(() => [])
      .then((d) => {
        if (activo) setDatos(d);
      });
    return () => {
      activo = false;
    };
  }, [clave]);

  return datos;
}
