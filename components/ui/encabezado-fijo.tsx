"use client";

import { type ReactNode, useEffect, useState } from "react";

/** Desde cuántos px de scroll el encabezado cambia a su estado "desplazado". */
const DESPLAZADO_DESDE = 24;

/** Barra superior fija: transparente con contenido azul marino arriba; blanca y poco transparente al bajar. */
export function EncabezadoFijo({ children }: { children: ReactNode }) {
  const [desplazado, setDesplazado] = useState(false);

  useEffect(() => {
    const alDesplazar = () => setDesplazado(window.scrollY > DESPLAZADO_DESDE);
    alDesplazar();
    window.addEventListener("scroll", alDesplazar, { passive: true });
    return () => window.removeEventListener("scroll", alDesplazar);
  }, []);

  return (
    <header className="encabezado" data-desplazado={desplazado}>
      {children}
    </header>
  );
}
