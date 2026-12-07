// SEO e IA de este sitio. Cada sitio de la marca tiene su propio enfoque para no competir entre ellos:
// - Principal (alalibreagency.com): la agencia en México y su especialidad (China, Jordania, Rusia).
// - Grupales: viajes en grupo con fechas confirmadas y precios.
// - Personalizados (este): viajes a la medida, con fechas y ruta propias.
// - Ala Deluxe: viajes privados de lujo.

/** Sitio principal: la agencia es la misma en los cuatro sitios y se identifica con este `@id`. */
export const AGENCIA = {
  nombre: "Ala Libre",
  url: "https://alalibreagency.com",
  id: "https://alalibreagency.com/#agencia",
} as const;

/** Dominio de este sitio; `NEXT_PUBLIC_SITE_URL` lo puede reemplazar. */
export const SITIO_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://alamedida.alalibreagency.com").replace(/\/$/, "");

/**
 * Última actualización real del contenido (sitemap): se pone a mano al publicar. Una fecha que cambia en cada
 * compilación (new Date()) hace que Google deje de confiar en ella.
 */
export const ULTIMA_ACTUALIZACION = new Date("2026-12-05");

export const SEO = {
  // Título completo de la etiqueta <title> y de OpenGraph (ya incluye el sufijo de marca con palabra clave).
  // Coincide con el h1 del banner: Google prefiere que el título y el encabezado principal digan lo mismo.
  titulo: "Viajes personalizados a la medida desde México | Ala Libre",
  descripcion:
    "Diseñamos contigo un viaje a la medida a China, Jordania, Rusia y más: tú eliges fechas, ruta, ritmo y presupuesto, y un asesor de Ala Libre arma el itinerario con vuelos y hoteles.",
  palabrasClave: [
    "viajes personalizados",
    "viajes a la medida",
    "itinerario a la medida",
    "viaje personalizado a China",
    "viaje a la medida a Jordania",
    "viaje personalizado a Rusia",
    "viajes en pareja",
    "viajes en familia",
  ],
} as const;
