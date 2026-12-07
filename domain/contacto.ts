/** Canal de WhatsApp de la agencia. */
export type ContactoWhatsApp = {
  /** Solo dígitos, con lada de país (formato wa.me). */
  numero: string;
  /** Mensaje prellenado de los botones de WhatsApp: pide información de los viajes personalizados. */
  saludoPersonalizados: string;
  /** Primera línea del mensaje con las respuestas de la solicitud. */
  saludoSolicitud: string;
};

export type RedSocial = { red: "instagram" | "facebook" | "tiktok"; nombre: string; href: string };

/** Datos de la agencia que van en el pie de página. */
export type DatosAgencia = {
  nombre: string;
  lema: string;
  direccion: string;
  horario: string;
  redes: readonly RedSocial[];
};
