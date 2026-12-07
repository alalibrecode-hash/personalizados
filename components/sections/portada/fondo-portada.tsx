import { getImageProps } from "next/image";
import type { FondoPortada as DatosFondo, ParCortes } from "@/domain/portada";

/** Pantallas verticales (celular): usan el corte vertical. */
const PANTALLA_VERTICAL = "(max-aspect-ratio: 3/4)";
const FOTO_HORIZONTAL = { width: 1920, height: 1080 };
const MAPA_HORIZONTAL = { width: 2560, height: 1440 };
const TAMANO_VERTICAL = { width: 720, height: 1280 };

type Props = {
  cortes: ParCortes;
  horizontal: { width: number; height: number };
  className: string;
  /** Solo la imagen que se ve al cargar compite por la red. */
  prioridad?: boolean;
};

/** Imagen a pantalla completa: corte horizontal en computadora y vertical en celular. */
function ImagenCortes({ cortes, horizontal, className, prioridad = false }: Props) {
  const comunes = { alt: "", sizes: "100vw", priority: prioridad };
  const { srcSet: vertical } = getImageProps({ ...comunes, ...TAMANO_VERTICAL, src: cortes.vertical }).props;
  const { props } = getImageProps({ ...comunes, ...horizontal, src: cortes.horizontal });
  return (
    <picture>
      <source media={PANTALLA_VERTICAL} srcSet={vertical} />
      {/* eslint-disable-next-line jsx-a11y/alt-text -- getImageProps ya trae alt y tamaños */}
      <img {...props} className={className} />
    </picture>
  );
}

/**
 * Fondo del banner: la garza y, encima, el mapa del mundo iluminado, que solo se ve donde pasa el mouse
 * (la linterna la mueve linterna-mapa.ts).
 */
export function FondoPortada({ foto, mapa }: DatosFondo) {
  return (
    <>
      <div className="fondo-portada" aria-hidden="true">
        <ImagenCortes cortes={foto} horizontal={FOTO_HORIZONTAL} className="fondo-portada__foto" prioridad />
      </div>
      <div className="mapa-portada" aria-hidden="true">
        <ImagenCortes cortes={mapa} horizontal={MAPA_HORIZONTAL} className="mapa-portada__imagen" />
      </div>
    </>
  );
}
