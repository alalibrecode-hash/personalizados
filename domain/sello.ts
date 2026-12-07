export type FormaSello = "circulo" | "rectangulo" | "ovalo" | "hexagono" | "triangulo";
export type TintaSello = "rojo" | "azul" | "verde" | "morado" | "ocre";
export type MotivoSello = "avion" | "pagoda" | "piramide" | "templo" | "montana" | "domo" | "palmera";

/** Sello decorativo de un país (no reproduce ningún sello oficial). */
export type Sello = {
  pais: string;
  movimiento: "ENTRADA" | "SALIDA";
  forma: FormaSello;
  tinta: TintaSello;
  motivo: MotivoSello;
};
