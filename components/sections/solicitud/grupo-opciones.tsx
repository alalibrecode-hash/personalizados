type Props = {
  nombre: string;
  opciones: readonly string[];
  elegidas: readonly string[];
  multiple: boolean;
  /** Muestra + o ✓: para cosas que se agregan. */
  agregable?: boolean;
  alElegir: (opcion: string) => void;
};

/** Opciones que se marcan con un toque: de una o de varias respuestas. */
export function GrupoOpciones({ nombre, opciones, elegidas, multiple, agregable = false, alElegir }: Props) {
  return (
    <div className="grupo-opciones">
      {opciones.map((opcion) => (
        <label key={opcion} className={agregable ? "opcion opcion--agregable" : "opcion"}>
          <input
            type={multiple ? "checkbox" : "radio"}
            name={nombre}
            checked={elegidas.includes(opcion)}
            onChange={() => alElegir(opcion)}
          />
          {agregable && (
            <svg viewBox="0 0 14 14" aria-hidden="true">
              <path d={elegidas.includes(opcion) ? "M2 7.5l3.5 3.5L12 3.5" : "M7 1.5v11M1.5 7h11"} />
            </svg>
          )}
          {opcion}
        </label>
      ))}
    </div>
  );
}
