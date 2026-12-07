export type Pais = {
  /** Código ISO de dos letras. */
  codigo: string;
  nombre: string;
  capital: string;
  /** Lugares conocidos: también sirven para encontrarlo y se recomiendan como actividades. */
  lugares: readonly string[];
};
