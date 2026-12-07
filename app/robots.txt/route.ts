import { SITIO_URL } from "@/data/seo";

// robots.txt escrito a mano: el `MetadataRoute.Robots` de Next no admite Content-Signal (contentsignals.org).
// Sí a buscadores y a respuestas de IA que citan el sitio; no a entrenar modelos.
export function GET() {
  const cuerpo = [
    "User-Agent: *",
    "Content-Signal: search=yes, ai-input=yes, ai-train=no",
    "Allow: /",
    "",
    `Host: ${SITIO_URL}`,
    `Sitemap: ${SITIO_URL}/sitemap.xml`,
    "",
  ].join("\n");
  return new Response(cuerpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
