import type { ContenidoGuiaViaje, ListaGuia, PreguntaFrecuente } from "@/domain/guia-viaje";

/**
 * Parte las preguntas en dos columnas independientes (la primera con una de más si son impares): así abrir una
 * respuesta no empuja la fila de la otra columna.
 */
function enDosBloques(preguntas: readonly PreguntaFrecuente[]) {
  const mitad = Math.ceil(preguntas.length / 2);
  return [preguntas.slice(0, mitad), preguntas.slice(mitad)].filter((bloque) => bloque.length > 0);
}

/** Respuesta en texto; si trae `enlace`, convierte esa parte del texto en un enlace (p. ej. la dirección hacia el mapa). */
function Respuesta({ respuesta, enlace }: Pick<PreguntaFrecuente, "respuesta" | "enlace">) {
  if (!enlace || !respuesta.includes(enlace.texto)) return <>{respuesta}</>;
  const [antes, despues] = respuesta.split(enlace.texto);
  return (
    <>
      {antes}
      <a href={enlace.href} target="_blank" rel="noopener noreferrer">
        {enlace.texto}
      </a>
      {despues}
    </>
  );
}

function Lista({ titulo, puntos, remate }: ListaGuia) {
  return (
    <div className="guia-viaje__lista">
      <h3>{titulo}</h3>
      <ul>
        {puntos.map((punto) => (
          <li key={punto}>{punto}</li>
        ))}
      </ul>
      {remate && <p className="guia-viaje__remate">{remate}</p>}
    </div>
  );
}

/**
 * Qué es un viaje a la medida y preguntas frecuentes, en texto visible y rastreable: es lo que Google y sus
 * respuestas de IA leen para entender el servicio. Server Component; las respuestas usan <details>.
 */
export function GuiaViaje({ titulo, introduccion, listas, filosofia, tituloPreguntas, preguntas }: ContenidoGuiaViaje) {
  return (
    <section className="guia-viaje" aria-labelledby="guia-viaje-titulo">
      <div className="guia-viaje__cabeza">
        <h2 id="guia-viaje-titulo">{titulo}</h2>
        <p>{introduccion}</p>
      </div>

      <div className="guia-viaje__listas">
        {listas.map((lista) => (
          <Lista key={lista.titulo} {...lista} />
        ))}
      </div>

      <blockquote className="guia-viaje__filosofia">
        <p>{filosofia}</p>
      </blockquote>

      <div className="guia-viaje__preguntas">
        <h2>{tituloPreguntas}</h2>
        <div className="guia-viaje__bloques">
          {enDosBloques(preguntas).map((bloque) => (
            <div key={bloque[0].pregunta} className="guia-viaje__bloque">
              {bloque.map(({ pregunta, respuesta, enlace }) => (
                <details key={pregunta} className="guia-viaje__pregunta">
                  <summary>{pregunta}</summary>
                  <p>
                    <Respuesta respuesta={respuesta} enlace={enlace} />
                  </p>
                </details>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
