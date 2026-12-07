const SITIO_PRINCIPAL = "https://alalibreagency.com";

/** Otros sitios de la marca, enlazados en el menú. */
export const SITIOS = {
  principal: { texto: "Ala Libre", href: SITIO_PRINCIPAL },
  grupales: { texto: "Grupales", href: "https://grupales.alalibreagency.com" },
} as const;

export const TERMINOS_Y_PRIVACIDAD = `${SITIO_PRINCIPAL}/terminos-y-privacidad`;
