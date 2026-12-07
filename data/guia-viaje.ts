import type { ContenidoGuiaViaje } from "@/domain/guia-viaje";
import { formatearTelefono } from "@/lib/telefono";
import { AGENCIA_CONTACTO } from "./agencia";
import { WHATSAPP } from "./contacto";

// Solo textos y datos ya aprobados en CONTEXTO-ALA-LIBRE.md: nada de cifras, reseñas ni promesas nuevas.
export const GUIA_VIAJE: ContenidoGuiaViaje = {
  titulo: "Diseñamos tu viaje personalizado contigo",
  introduccion:
    "Cuéntanos a dónde quieres ir, cuándo y con qué presupuesto: un asesor de Ala Libre arma tu itinerario a la medida.",
  listas: [
    {
      titulo: "Lo que incluye un viaje a la medida",
      puntos: [
        "Fechas flexibles",
        "Rutas diseñadas a medida",
        "Hoteles según el estilo del viajero",
        "Recomendaciones reales, no “lugares de moda”",
      ],
    },
    {
      titulo: "Lo que nos distingue",
      puntos: [
        "Guías de habla hispana",
        "Auriculares en los recorridos, según el tour",
        "Apoyo humano durante todo el viaje",
        "Gastronomía auténtica, sin comisiones turísticas",
        "Soporte antes, durante y después del viaje",
      ],
      remate: "Preferimos calidad antes que volumen.",
    },
  ],
  filosofia: "No buscamos ser la agencia más barata. Buscamos ser una de las más memorables.",
  tituloPreguntas: "Preguntas frecuentes sobre los viajes personalizados",
  preguntas: [
    {
      pregunta: "¿Qué es un viaje personalizado?",
      respuesta:
        "Es tu propio viaje, a tu ritmo y con el presupuesto que tengas: armamos contigo el itinerario, con fechas, rutas y hoteles según tu estilo.",
    },
    {
      pregunta: "¿A qué destinos pueden armar mi viaje?",
      respuesta:
        "Nos especializamos en destinos que suelen intimidar por idioma, cultura, logística o distancia. China es nuestro destino estrella; también armamos viajes a Japón, India, Jordania, Rusia, Mongolia, Sudáfrica y más.",
    },
    {
      pregunta: "¿Cómo empiezo a armar mi viaje?",
      respuesta: `Responde las preguntas de esta página o escríbenos por WhatsApp al ${formatearTelefono(WHATSAPP.numero)}: cuéntanos a dónde quieres ir, cuándo y con qué presupuesto, y un asesor de Ala Libre arma tu itinerario a la medida.`,
    },
    {
      pregunta: "¿Cómo se paga el viaje?",
      respuesta:
        "Con plan de pagos. Aceptamos transferencia o depósito (SPEI) y tarjeta.",
    },
    {
      pregunta: "¿Los guías hablan español?",
      respuesta: "Trabajamos con guías de habla hispana, sujeto a disponibilidad en cada destino y recorrido.",
    },
    {
      pregunta: "¿Dónde están y en qué horario atienden?",
      respuesta: `Nuestra oficina está en ${AGENCIA_CONTACTO.direccion}. Horario: ${AGENCIA_CONTACTO.horario}.`,
      enlace: { texto: AGENCIA_CONTACTO.direccion, href: "https://maps.app.goo.gl/CWsTrNAwM7cFXA9C9" },
    },
    {
      pregunta: "¿Ala Libre es una agencia registrada?",
      respuesta:
        "Sí. Estamos inscritos en el Registro Nacional de Turismo de Sectur como agencia de viajes (RNT No. 4211194164) y contamos con el Distintivo “M” del programa Moderniza.",
    },
  ],
};
