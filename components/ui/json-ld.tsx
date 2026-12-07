import { serializarJsonLd } from "@/lib/datos-estructurados";

/** Datos estructurados de la página (JSON-LD). */
export function JsonLd({ datos }: { datos: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializarJsonLd(datos) }} />;
}
