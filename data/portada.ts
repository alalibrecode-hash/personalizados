import type { ContenidoPortada } from "@/domain/portada";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { WHATSAPP } from "./contacto";

/** Textos del banner principal (frase y descripción aprobadas en CONTEXTO-ALA-LIBRE.md). */
export const PORTADA: ContenidoPortada = {
  titulo: {
    destacado: "Viajes personalizados a la medida",
    complemento: "desde México a cualquier parte del mundo",
  },
  descripcion:
    "Tu propio viaje, a tu ritmo y con el presupuesto que tengas: armamos contigo el itinerario, con fechas, rutas y hoteles según tu estilo.",
  frase: "La única historia que importa es la historia que hacemos hoy",
  accion: {
    texto: "Arma tu viaje por WhatsApp",
    href: buildWhatsAppUrl(WHATSAPP.numero, WHATSAPP.saludoPersonalizados),
  },
  fondo: {
    // Garza azul sobre fondo claro (hecha con Higgsfield).
    foto: {
      horizontal: "/images/portada/garza-banner-2026.webp",
      vertical: "/images/portada/garza-banner-movil-2026.webp",
    },
    // Mapa iluminado por detrás (scripts/generar-mapa.mjs).
    mapa: {
      horizontal: "/images/portada/mapa-mundo-2026.webp",
      vertical: "/images/portada/mapa-mundo-movil-2026.webp",
    },
  },
  cambioVista: { aMapa: "Ver mapa", aFoto: "Ver garza" },
};
