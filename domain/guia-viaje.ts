/** Pregunta frecuente con su respuesta en texto plano. */
export type PreguntaFrecuente = {
  pregunta: string;
  respuesta: string;
  /** Si una parte de la respuesta debe ser un enlace (p. ej. la dirección hacia Google Maps). */
  enlace?: { texto: string; href: string };
};

/** Lista con título (lo que incluye el viaje, lo que distingue a la agencia…). */
export type ListaGuia = {
  titulo: string;
  puntos: readonly string[];
  /** Frase que cierra la lista. */
  remate?: string;
};

/** Sección informativa de la página: explica el servicio con texto rastreable y responde dudas comunes. */
export type ContenidoGuiaViaje = {
  titulo: string;
  introduccion: string;
  listas: readonly ListaGuia[];
  filosofia: string;
  tituloPreguntas: string;
  preguntas: readonly PreguntaFrecuente[];
};
