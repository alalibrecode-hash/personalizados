import { GrupoOpciones } from "./grupo-opciones";

type Grupo = { pais: string; opciones: readonly string[]; elegidas: readonly string[] };

type Props = { grupos: readonly Grupo[]; alElegir: (opcion: string, pais: string) => void };

/** Opciones recomendadas de cada país elegido. */
export function Recomendaciones({ grupos, alElegir }: Props) {
  if (grupos.length === 0) return null;
  return (
    <div className="recomendaciones" data-lenis-prevent>
      {grupos.map(({ pais, opciones, elegidas }) => (
        <div key={pais}>
          <p>{`Te recomendamos en ${pais}`}</p>
          <GrupoOpciones
            nombre={pais}
            opciones={opciones}
            elegidas={elegidas}
            multiple
            alElegir={(opcion) => alElegir(opcion, pais)}
          />
        </div>
      ))}
    </div>
  );
}
