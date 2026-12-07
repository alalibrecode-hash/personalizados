import { describirFechas, FECHAS_VACIAS, type Fechas } from "./fechas";
import { esDePais } from "./ruta";

export type Pregunta = {
  id: string;
  titulo: string;
  ayuda: string;
  opciones: readonly string[];
  /** Se puede elegir más de una opción. */
  multiple: boolean;
  foto: string;
  /** Opción que abre un control: buscador de países, selector de fechas o un campo para escribir. */
  otra?: { opcion: string; etiqueta: string; control: "paises" | "fechas" | "texto" };
  /** Se contesta con un buscador de ciudades. */
  ciudades?: { etiqueta: string };
  /** No se puede seguir sin contestarla; es el aviso que se muestra. */
  obligatoria?: string;
  /** Se contesta con un número de días. */
  pideDias?: boolean;
  /** Pregunta abierta: se contesta escribiendo. */
  abierta?: { etiqueta: string; ejemplo: string };
};

export type Solicitud = {
  /** Opciones elegidas por pregunta (id de la pregunta → opciones). */
  elegidas: Readonly<Record<string, readonly string[]>>;
  /** Lo escrito en las preguntas abiertas (id de la pregunta → texto). */
  textos: Readonly<Record<string, string>>;
  fechas: Fechas;
  /** Actividades de la ruta que se quitaron (todas vienen elegidas). */
  quitadas: readonly string[];
  /** Días que quiere estar en destino; null si aún no los elige. */
  dias: number | null;
};

export const DIAS = { min: 10, max: 60 } as const;

export const SOLICITUD_VACIA: Solicitud = {
  elegidas: {},
  textos: {},
  fechas: FECHAS_VACIAS,
  quitadas: [],
  dias: null,
};

export type DatosContacto = {
  nombre: string;
  telefono: string;
  correo: string;
};

export type Respuesta = { titulo: string; respuesta: string };

/** Respuestas agregadas con el buscador (no están en la lista de opciones). */
export const agregadas = (pregunta: Pregunta, elegidas: readonly string[]) =>
  elegidas.filter((o) => !pregunta.opciones.includes(o));

/** Opciones para mostrar y enviar: si se agregaron otras, sobra la opción que abrió el buscador. */
export function elegidasDe(pregunta: Pregunta, { elegidas }: Solicitud): readonly string[] {
  const propias = elegidas[pregunta.id] ?? [];
  const otra = pregunta.otra?.opcion;
  return otra && agregadas(pregunta, propias).length > 0 ? propias.filter((o) => o !== otra) : propias;
}

/**
 * Marca o desmarca una opción; si la pregunta es de una sola respuesta, reemplaza la anterior.
 * Al desmarcar la que abre el buscador se quitan también las agregadas.
 */
export function alternarOpcion(solicitud: Solicitud, pregunta: Pregunta, opcion: string): Solicitud {
  const actuales = solicitud.elegidas[pregunta.id] ?? [];
  const sinOpcion = actuales.filter((o) => o !== opcion);
  const quitada = sinOpcion.length < actuales.length;
  const nuevas = quitada ? sinOpcion : pregunta.multiple ? [...actuales, opcion] : [opcion];
  const cierraBuscador = quitada && opcion === pregunta.otra?.opcion;
  const finales = cierraBuscador ? nuevas.filter((o) => pregunta.opciones.includes(o)) : nuevas;
  return { ...solicitud, elegidas: { ...solicitud.elegidas, [pregunta.id]: finales } };
}

/** Quita las ciudades de países que ya no están elegidos. */
export function conservarCiudades(solicitud: Solicitud, idCiudades: string, paises: readonly string[]): Solicitud {
  const ciudades = (solicitud.elegidas[idCiudades] ?? []).filter((c) => paises.some((p) => esDePais(c, p)));
  return { ...solicitud, elegidas: { ...solicitud.elegidas, [idCiudades]: ciudades } };
}

/** Quita una actividad de la ruta, o la regresa. */
export const alternarActividad = (solicitud: Solicitud, clave: string): Solicitud => ({
  ...solicitud,
  quitadas: solicitud.quitadas.includes(clave)
    ? solicitud.quitadas.filter((q) => q !== clave)
    : [...solicitud.quitadas, clave],
});

export const escribirTexto = (solicitud: Solicitud, pregunta: Pregunta, texto: string): Solicitud => ({
  ...solicitud,
  textos: { ...solicitud.textos, [pregunta.id]: texto },
});

/** Lo escrito en la pregunta; si se escribe en "Otro", solo cuenta mientras esa opción esté elegida. */
function textoDe({ id, otra }: Pregunta, { textos, elegidas }: Solicitud): string {
  const cerrado = otra?.control === "texto" && !elegidas[id]?.includes(otra.opcion);
  return cerrado ? "" : (textos[id]?.trim() ?? "");
}

/** Aviso de lo que falta para poder seguir; null si no falta nada. */
export function avisoDe(pregunta: Pregunta, solicitud: Solicitud): string | null {
  const { obligatoria, pideDias, otra } = pregunta;
  if (!obligatoria) return null;
  // La opción que solo abre el buscador ("Otro destino") o el campo vacío no cuenta como respuesta.
  const contestada = pideDias
    ? solicitud.dias !== null
    : elegidasDe(pregunta, solicitud).some((o) => o !== otra?.opcion) || textoDe(pregunta, solicitud) !== "";
  return contestada ? null : obligatoria;
}

/** Lo contestado en cada pregunta, listo para mandarse a un asesor. Omite las que se dejaron vacías. */
export function resumir(preguntas: readonly Pregunta[], solicitud: Solicitud): Respuesta[] {
  return preguntas
    .map((p) => {
      const opciones = elegidasDe(p, solicitud);
      const conFechas = p.otra?.control === "fechas" && opciones.includes(p.otra.opcion);
      const partes = [
        opciones.join(", "),
        conFechas && describirFechas(solicitud.fechas),
        p.pideDias && solicitud.dias !== null && `${solicitud.dias} días`,
        textoDe(p, solicitud),
      ];
      return { titulo: p.titulo, respuesta: partes.filter(Boolean).join(". ") };
    })
    .filter(({ respuesta }) => respuesta);
}
