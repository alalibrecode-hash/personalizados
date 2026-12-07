import { MARCA } from "./marca";

/** Textos de la solicitud. */
export const SOLICITUD = {
  titulo: "¿Cómo es tu viaje ideal?",
  descripcion: "Responde unas preguntas y armamos tu propuesta.",
  final: {
    titulo: `Tu viaje ${MARCA.nombre}`,
    descripcion: "Esta es una idea de ruta. Quita lo que no te guste y déjanos tus datos para mandarte el precio.",
    foto: "/images/solicitud/contacto.webp",
  },
} as const;
