import { normalizar } from "@/lib/texto-busqueda";

/** Nombre con lo que falta por escribir en negritas (si lo escrito es su inicio). */
export function Resaltar({ nombre, texto }: { nombre: string; texto: string }) {
  const escrito = texto.trim();
  if (!normalizar(nombre).startsWith(normalizar(escrito))) return <b>{nombre}</b>;
  return (
    <span className="buscador__nombre">
      {nombre.slice(0, escrito.length)}
      <b>{nombre.slice(escrito.length)}</b>
    </span>
  );
}
