const ID = "tinta-sello";

/** Valor para `filter`: da a un SVG la textura de tinta de sello (borde irregular y huecos sin tinta). */
export const FILTRO_TINTA = `url(#${ID})`;

/** Definición del filtro; se monta una sola vez por página. */
export function FiltroTinta() {
  return (
    <svg width="0" height="0" className="absolute" aria-hidden="true">
      <filter id={ID} x="-5%" y="-5%" width="110%" height="110%" colorInterpolationFilters="sRGB">
        <feTurbulence type="fractalNoise" baseFrequency="0.35" numOctaves="2" seed="4" result="grano" />
        <feDisplacementMap in="SourceGraphic" in2="grano" scale="2.2" result="borde" />
        <feTurbulence type="fractalNoise" baseFrequency="0.55 0.4" numOctaves="3" seed="11" result="papel" />
        {/* El ruido pasa a transparencia: donde es bajo, la tinta no marcó. */}
        <feColorMatrix in="papel" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  5 0 0 0 -1.1" result="huecos" />
        <feComposite in="borde" in2="huecos" operator="in" />
      </filter>
    </svg>
  );
}
