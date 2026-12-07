/** Enlace de acción (botón): texto que nombra la acción y destino. */
export type Accion = {
  texto: string;
  href: string;
};

/** Foto en dos cortes: horizontal (computadora) y vertical (celular). */
export type ParCortes = {
  horizontal: string;
  vertical: string;
};

/** Fondo del banner: la garza azul sobre fondo claro y el mapa que descubre el mouse. */
export type FondoPortada = {
  foto: ParCortes;
  mapa: ParCortes;
};

/** Contenido del banner principal. */
export type ContenidoPortada = {
  /** El h1 completo: una parte grande y el complemento en un renglón más chico, dentro del mismo h1. */
  titulo: { destacado: string; complemento: string };
  descripcion: string;
  /** Frase destacada (se muestra entre comillas). */
  frase: string;
  accion: Accion;
  fondo: FondoPortada;
  /** Texto del botón que alterna el fondo entre la garza y el mapa completo. */
  cambioVista: { aMapa: string; aFoto: string };
};
