// Medición del sitio. Las etiquetas (GA4, Ads, Meta…) se configuran dentro del contenedor de Google Tag Manager; Clarity va aparte.

/** Contenedor de Google Tag Manager de este sitio. */
const CONTENEDOR_GTM = "GTM-5BPLQSQZ";

/** `NEXT_PUBLIC_GTM_ID` lo puede reemplazar (lista separada por comas; vacío lo desactiva). */
export const GTM_IDS = (process.env.NEXT_PUBLIC_GTM_ID ?? CONTENEDOR_GTM)
  .split(",")
  .map((id) => id.trim())
  .filter(Boolean);

/** Microsoft Clarity de este sitio. `NEXT_PUBLIC_CLARITY_ID` lo reemplaza; vacío lo desactiva. */
export const CLARITY_ID = (process.env.NEXT_PUBLIC_CLARITY_ID ?? "zpxjg4fnub").trim();
