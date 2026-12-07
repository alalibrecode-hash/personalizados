import type { Sello } from "@/domain/sello";

/** Un sello por cada país ya visitado (lista confirmada en CONTEXTO-ALA-LIBRE.md), en el orden en que se pegan. */
export const SELLOS: readonly Sello[] = [
  { pais: "CHINA", movimiento: "ENTRADA", forma: "circulo", tinta: "rojo", motivo: "pagoda" },
  { pais: "JORDANIA", movimiento: "ENTRADA", forma: "rectangulo", tinta: "ocre", motivo: "templo" },
  { pais: "JAPÓN", movimiento: "SALIDA", forma: "hexagono", tinta: "azul", motivo: "pagoda" },
  { pais: "INDIA", movimiento: "ENTRADA", forma: "ovalo", tinta: "morado", motivo: "domo" },
  { pais: "PERÚ", movimiento: "ENTRADA", forma: "triangulo", tinta: "verde", motivo: "montana" },
  { pais: "SUDÁFRICA", movimiento: "SALIDA", forma: "rectangulo", tinta: "azul", motivo: "montana" },
  { pais: "TURQUÍA", movimiento: "ENTRADA", forma: "circulo", tinta: "azul", motivo: "domo" },
  { pais: "MÉXICO", movimiento: "SALIDA", forma: "ovalo", tinta: "verde", motivo: "piramide" },
  { pais: "FRANCIA", movimiento: "ENTRADA", forma: "rectangulo", tinta: "morado", motivo: "avion" },
  { pais: "BRASIL", movimiento: "ENTRADA", forma: "hexagono", tinta: "verde", motivo: "palmera" },
  { pais: "ITALIA", movimiento: "SALIDA", forma: "circulo", tinta: "ocre", motivo: "templo" },
  { pais: "RUSIA", movimiento: "ENTRADA", forma: "triangulo", tinta: "rojo", motivo: "domo" },
  { pais: "COSTA RICA", movimiento: "ENTRADA", forma: "ovalo", tinta: "rojo", motivo: "palmera" },
  { pais: "CANADÁ", movimiento: "SALIDA", forma: "rectangulo", tinta: "rojo", motivo: "montana" },
  { pais: "COLOMBIA", movimiento: "ENTRADA", forma: "circulo", tinta: "morado", motivo: "avion" },
  { pais: "GUATEMALA", movimiento: "SALIDA", forma: "hexagono", tinta: "ocre", motivo: "piramide" },
];
