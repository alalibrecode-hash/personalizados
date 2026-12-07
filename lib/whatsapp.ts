/** Inicio común de todos los mensajes: la agencia sabe que el contacto llegó por el sitio web. */
const SALUDO_DEL_SITIO = "¡Hola! Visité su sitio web y me interesan sus servicios.";

/** "¡Hola! Visité su sitio web… ¿Me podrían enviar información sobre {tema}?" */
export const pedirInformacion = (tema: string) =>
  `${SALUDO_DEL_SITIO} ¿Me podrían enviar información sobre ${tema}?`;

/** El mismo inicio, seguido de una petición concreta (p. ej. el viaje que armó en la solicitud). */
export const mensajeDelSitio = (peticion: string) => `${SALUDO_DEL_SITIO} ${peticion}`;

/** Enlace de WhatsApp (wa.me) con un mensaje prellenado. `numero` solo dígitos, con lada de país. */
export function buildWhatsAppUrl(numero: string, mensaje: string): string {
  return `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
}
