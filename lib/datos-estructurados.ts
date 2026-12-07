// Datos estructurados (Schema.org en JSON-LD) para buscadores e IA. Solo hechos reales del sitio.
import { AGENCIA, SEO, SITIO_URL } from "@/data/seo";

type JsonLd = Record<string, unknown>;

/** El servicio de viajes personalizados, ofrecido por la misma agencia que el sitio principal. */
export function servicioPersonalizados(): JsonLd {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: "Viajes personalizados a la medida",
    serviceType: "Viajes a la medida",
    description: SEO.descripcion,
    url: SITIO_URL,
    provider: { "@type": "TravelAgency", "@id": AGENCIA.id, name: AGENCIA.nombre, url: AGENCIA.url },
    areaServed: { "@type": "Country", name: "México" },
    availableLanguage: ["es"],
  };
}

/** JSON listo para un <script type="application/ld+json">: escapa "<" para que nada cierre la etiqueta. */
export const serializarJsonLd = (datos: JsonLd) => JSON.stringify(datos).replace(/</g, "\u003c");
