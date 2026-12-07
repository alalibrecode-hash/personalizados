import { DIAS } from "@/domain/solicitud";

const PLANES = [
  { dias: 10, texto: "4 ciudades, lo esencial" },
  { dias: 15, texto: "5 ciudades, con calma", recomendado: true },
  { dias: 20, texto: "5 ciudades, sin prisa" },
];

type Props = { dias: number | null; unSoloPais: boolean; alCambiar: (dias: number) => void };

/** Cuántos días: tres duraciones (la de en medio destaca) y botones para ajustar. */
export function SelectorDias({ dias, unSoloPais, alCambiar }: Props) {
  const cambiar = (salto: number) => alCambiar(dias === null ? DIAS.min : dias + salto);

  return (
    <div className="selector-dias">
      <div className="selector-dias__planes">
        {PLANES.map((plan) => (
          <button
            key={plan.dias}
            type="button"
            className="plan-dias"
            data-recomendado={plan.recomendado}
            aria-pressed={plan.dias === dias}
            onClick={() => alCambiar(plan.dias)}
          >
            {plan.recomendado && <span className="plan-dias__etiqueta">Recomendado</span>}
            <b>{`${plan.dias} días`}</b>
            {unSoloPais && <span>{plan.texto}</span>}
          </button>
        ))}
      </div>
      <div className="selector-dias__contador">
        <button type="button" aria-label="Un día menos" disabled={!dias || dias <= DIAS.min} onClick={() => cambiar(-1)}>
          −
        </button>
        <output aria-live="polite">{dias ? `${dias} días` : "— días"}</output>
        <button type="button" aria-label="Un día más" disabled={dias === DIAS.max} onClick={() => cambiar(1)}>
          +
        </button>
      </div>
    </div>
  );
}
