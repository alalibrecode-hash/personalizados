import { Buscador } from "@/components/ui/buscador";
import { ALIAS_PAISES } from "@/data/alias-paises";
import { PAISES } from "@/data/paises.generated";
import { crearBuscador } from "@/lib/buscador";

const buscarPaises = crearBuscador(
  PAISES.map(({ nombre, capital, lugares }) => ({
    valor: nombre,
    nombre,
    alias: ALIAS_PAISES[nombre],
    lugares: [capital, ...lugares],
  })),
);

type Props = {
  etiqueta: string;
  /** Países ya elegidos (aquí o en los botones): no se sugieren. */
  omitir: readonly string[];
  elegidos: readonly string[];
  alAlternar: (pais: string) => void;
};

export function BuscadorPaises({ etiqueta, omitir, elegidos, alAlternar }: Props) {
  return (
    <Buscador
      etiqueta={etiqueta}
      ejemplo="Escribe un país"
      vacio="No encontramos ese país."
      elegidos={elegidos}
      buscar={(texto) => buscarPaises(texto, omitir)}
      alAlternar={alAlternar}
    />
  );
}
