/** Aviso de una sola vez entre partes de la página: quien llega tarde lo recibe de inmediato. */
function crearAviso(nombre: string) {
  const evento = `ala:${nombre}`;
  const marca = `data-${nombre}`;

  return {
    avisar() {
      document.documentElement.setAttribute(marca, "true");
      window.dispatchEvent(new Event(evento));
    },
    /** Llama a `accion` cuando ocurra (o ya si ocurrió). Devuelve la función para dejar de escuchar. */
    alOcurrir(accion: () => void): () => void {
      if (document.documentElement.getAttribute(marca) === "true") {
        accion();
        return () => {};
      }
      window.addEventListener(evento, accion, { once: true });
      return () => window.removeEventListener(evento, accion);
    },
  };
}

/** La pantalla de carga empieza a irse. */
export const cargaLista = crearAviso("carga-lista");
/** El banner principal empieza a verse. */
export const portadaVisible = crearAviso("portada-visible");
