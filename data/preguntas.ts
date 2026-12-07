import type { Pregunta } from "@/domain/solicitud";
import { TIPOS_VIAJE } from "./tipos-viaje";

const FOTOS = "/images/solicitud";
const VARIAS = "Elige las que quieras.";
const UNA = "Elige una.";

/** Tipo de viaje: según él cambia la ruta. */
export const ID_TIPO = "tipo";

/** Pregunta de la que salen los países para recomendar actividades. */
export const ID_DESTINO = "destino";

/** Ciudades que el usuario quiere visitar. */
export const ID_CIUDADES = "ciudades";

/** Preguntas para conocer el viaje que busca el usuario, en orden. */
export const PREGUNTAS: readonly Pregunta[] = [
  {
    id: ID_TIPO,
    titulo: "¿Qué tipo de viaje buscas?",
    ayuda: VARIAS,
    // Sin "A tu medida", que es el cierre de la ruleta.
    opciones: [...TIPOS_VIAJE.slice(0, -1), "Otro motivo"],
    multiple: true,
    foto: `${FOTOS}/desierto-jordania.webp`,
    obligatoria: "Elige al menos un tipo de viaje o escribe tu motivo.",
    otra: { opcion: "Otro motivo", etiqueta: "¿Cuál es tu motivo?", control: "texto" },
  },
  {
    id: ID_DESTINO,
    titulo: "¿A dónde quieres ir?",
    ayuda: VARIAS,
    opciones: ["China", "Japón", "India", "Jordania", "Turquía", "Sudáfrica", "Perú", "Otro destino"],
    multiple: true,
    foto: `${FOTOS}/taj-mahal-india.webp`,
    obligatoria: "Elige al menos un país.",
    otra: { opcion: "Otro destino", etiqueta: "¿Qué país?", control: "paises" },
  },
  {
    id: ID_CIUDADES,
    titulo: "¿Qué ciudades quieres visitar?",
    ayuda: "Opcional. Si no eliges, armamos la ruta según tu tipo de viaje.",
    opciones: [],
    multiple: true,
    foto: `${FOTOS}/ciudad-china.webp`,
    ciudades: { etiqueta: "Agrega otra ciudad" },
  },
  {
    id: "compania",
    titulo: "¿Con quién viajas?",
    ayuda: UNA,
    opciones: ["Por mi cuenta", "En pareja", "Con mi familia", "Con amigos", "Con mi empresa"],
    multiple: false,
    foto: `${FOTOS}/tejado-china.webp`,
  },
  {
    id: "fecha",
    titulo: "¿Cuándo quieres viajar?",
    ayuda: UNA,
    opciones: [
      "Ya tengo fechas",
      "En menos de 3 meses",
      "De 3 a 6 meses",
      "De 6 meses a un año",
      "Más adelante",
      "Tengo fechas flexibles",
    ],
    multiple: false,
    foto: `${FOTOS}/cerezos-japon.webp`,
    otra: { opcion: "Ya tengo fechas", etiqueta: "¿Qué fechas?", control: "fechas" },
  },
  {
    id: "dias",
    titulo: "¿Cuántos días quieres estar en destino?",
    ayuda: "Con esto armamos tu ruta.",
    opciones: [],
    multiple: false,
    foto: `${FOTOS}/volcan-costa-rica.webp`,
    pideDias: true,
    obligatoria: "Elige cuántos días.",
  },
  {
    id: "ritmo",
    titulo: "¿Qué ritmo te gusta?",
    ayuda: UNA,
    opciones: ["Tranquilo", "Equilibrado", "Quiero verlo todo"],
    multiple: false,
    foto: `${FOTOS}/pueblo-china.webp`,
  },
  {
    id: "actividades",
    titulo: "¿Ya tienes algo en mente?",
    ayuda: "Opcional. Un asesor le pone precio a lo que agregues.",
    opciones: [],
    multiple: true,
    foto: `${FOTOS}/plaza-roja-rusia.webp`,
    abierta: {
      etiqueta: "Actividades, ciudades o tu itinerario",
      ejemplo: "Quiero ver la Muralla China y pasar 3 días en Shanghái…",
    },
  },
];
