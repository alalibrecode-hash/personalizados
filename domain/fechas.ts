export type ModoFechas = "mes" | "semanas" | "dias";

export type Fechas = {
  modo: ModoFechas;
  /** Mes en formato AAAA-MM. */
  mes: string;
  /** Semanas del mes (1 a 4). */
  semanas: readonly number[];
  /** Días exactos en formato AAAA-MM-DD. */
  desde: string;
  hasta: string;
};

export const FECHAS_VACIAS: Fechas = { modo: "mes", mes: "", semanas: [], desde: "", hasta: "" };

const enFecha = (texto: string) => new Date(`${texto}T12:00:00`);
export const nombreMes = (mes: string) =>
  enFecha(`${mes}-01`).toLocaleDateString("es-MX", { month: "long", year: "numeric" });
const nombreDia = (dia: string) =>
  enFecha(dia).toLocaleDateString("es-MX", { day: "numeric", month: "long", year: "numeric" });

/** Fechas elegidas en palabras; vacío si aún no están completas. */
export function describirFechas({ modo, mes, semanas, desde, hasta }: Fechas): string {
  if (modo === "dias") return desde && hasta ? `Del ${nombreDia(desde)} al ${nombreDia(hasta)}` : "";
  if (!mes) return "";
  if (modo === "semanas" && semanas.length > 0) {
    return `Semana ${[...semanas].sort().join(" y ")} de ${nombreMes(mes)}`;
  }
  return `En ${nombreMes(mes)}`;
}
