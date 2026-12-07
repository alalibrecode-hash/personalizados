import type { ContactoWhatsApp } from "@/domain/contacto";
import { mensajeDelSitio, pedirInformacion } from "@/lib/whatsapp";

/** Datos de contacto confirmados (ver CONTEXTO-ALA-LIBRE.md). */
export const WHATSAPP: ContactoWhatsApp = {
  numero: "522211201356", // +52 221 120 1356
  saludoPersonalizados: pedirInformacion("sus viajes personalizados"),
  saludoSolicitud: mensajeDelSitio("Quiero armar mi viaje personalizado con estos datos:"),
};
