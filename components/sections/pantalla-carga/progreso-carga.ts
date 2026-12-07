/**
 * Avisa el progreso real de la carga (0 a 1): fuentes, imágenes que la página pide de entrada y evento `load`.
 * Si algo se cuelga, a los `maxMs` la da por terminada. Devuelve la función para dejar de medir.
 */
export function medirCarga(alProgresar: (progreso: number) => void, maxMs: number): () => void {
  const cancelar = new AbortController();
  const { signal } = cancelar;
  const imagenes = [...document.images].filter((img) => img.loading !== "lazy" && !img.complete);
  const total = imagenes.length + 2; // más las fuentes y el evento `load`
  let listos = 0;

  const terminar = () => {
    if (signal.aborted) return;
    cancelar.abort();
    alProgresar(1);
  };
  const sumar = () => {
    if (signal.aborted) return;
    listos += 1;
    if (listos < total) alProgresar(listos / total);
  };

  document.fonts.ready.then(sumar);
  imagenes.forEach((img) => {
    img.addEventListener("load", sumar, { once: true, signal });
    img.addEventListener("error", sumar, { once: true, signal });
  });
  if (document.readyState === "complete") setTimeout(terminar, 0);
  else window.addEventListener("load", terminar, { once: true, signal });
  const tope = setTimeout(terminar, maxMs);

  return () => {
    clearTimeout(tope);
    cancelar.abort();
  };
}
