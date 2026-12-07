import { WHATSAPP } from "@/data/contacto";
import { MARCA } from "@/data/marca";
import { AGENCIA, SEO, SITIO_URL } from "@/data/seo";

// /llms.txt (llmstxt.org): resumen del sitio para modelos de lenguaje.
export function GET() {
  const cuerpo = [
    `# ${MARCA.nombre}`,
    "",
    `> ${SEO.descripcion}`,
    "",
    `${MARCA.nombre} es el sitio de viajes personalizados de ${AGENCIA.nombre}, agencia de viajes en México con oficina en Puebla. Atención en español por WhatsApp (+${WHATSAPP.numero}).`,
    "",
    "## Páginas",
    "",
    `- [Inicio](${SITIO_URL}): arma tu viaje a la medida con fechas, ruta y presupuesto propios.`,
    "",
    "## Otros sitios de Ala Libre",
    "",
    `- [Ala Libre](${AGENCIA.url}): la agencia, sus destinos y sus tres formas de viajar.`,
    "- [Viajes grupales](https://grupales.alalibreagency.com): salidas en grupo con fechas confirmadas y precios.",
    "- [Ala Deluxe](https://aladeluxe.alalibreagency.com): viajes privados de lujo.",
    "",
  ].join("\n");
  return new Response(cuerpo, { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
