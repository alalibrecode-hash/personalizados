import { Campo } from "@/components/ui/campo";
import { type Fechas, type ModoFechas, nombreMes } from "@/domain/fechas";
import { GrupoOpciones } from "./grupo-opciones";

const MODOS: Record<ModoFechas, string> = { mes: "Un mes", semanas: "Unas semanas", dias: "Días exactos" };
const SEMANAS = [1, 2, 3, 4];
const MESES_A_MOSTRAR = 24;

const dosDigitos = (n: number) => String(n).padStart(2, "0");
const claveMes = (f: Date) => `${f.getFullYear()}-${dosDigitos(f.getMonth() + 1)}`;

function proximosMeses(): string[] {
  const hoy = new Date();
  return Array.from({ length: MESES_A_MOSTRAR }, (_, i) =>
    claveMes(new Date(hoy.getFullYear(), hoy.getMonth() + i, 1)),
  );
}

function hoyTexto(): string {
  const hoy = new Date();
  return `${claveMes(hoy)}-${dosDigitos(hoy.getDate())}`;
}

type Props = { fechas: Fechas; alCambiar: (fechas: Fechas) => void };

/** Fechas que el usuario ya tiene: un mes, unas semanas de un mes o días exactos. */
export function SelectorFechas({ fechas, alCambiar }: Props) {
  const cambiar = (cambio: Partial<Fechas>) => alCambiar({ ...fechas, ...cambio });
  const alternarSemana = (texto: string) => {
    const semana = Number(texto.at(-1));
    const { semanas } = fechas;
    cambiar({ semanas: semanas.includes(semana) ? semanas.filter((s) => s !== semana) : [...semanas, semana] });
  };
  const elegirModo = (texto: string) => {
    const modo = (Object.keys(MODOS) as ModoFechas[]).find((m) => MODOS[m] === texto);
    if (modo) cambiar({ modo });
  };
  const { modo, mes, semanas, desde, hasta } = fechas;

  return (
    <div className="selector-fechas">
      <GrupoOpciones
        nombre="modo-fechas"
        opciones={Object.values(MODOS)}
        elegidas={[MODOS[modo]]}
        multiple={false}
        alElegir={elegirModo}
      />
      {modo === "dias" ? (
        <div className="selector-fechas__par">
          <Campo etiqueta="Desde">
            {(id) => (
              <input
                id={id}
                type="date"
                min={hoyTexto()}
                value={desde}
                onChange={({ target }) =>
                  cambiar({ desde: target.value, hasta: hasta && hasta < target.value ? "" : hasta })
                }
              />
            )}
          </Campo>
          <Campo etiqueta="Hasta">
            {(id) => (
              <input
                id={id}
                type="date"
                min={desde || hoyTexto()}
                value={hasta}
                onChange={(e) => cambiar({ hasta: e.target.value })}
              />
            )}
          </Campo>
        </div>
      ) : (
        <Campo etiqueta="Mes">
          {(id) => (
            <select id={id} value={mes} onChange={(e) => cambiar({ mes: e.target.value })}>
              <option value="">Elige un mes</option>
              {proximosMeses().map((m) => (
                <option key={m} value={m}>
                  {nombreMes(m)}
                </option>
              ))}
            </select>
          )}
        </Campo>
      )}
      {modo === "semanas" && (
        <GrupoOpciones
          nombre="semanas"
          opciones={SEMANAS.map((s) => `Semana ${s}`)}
          elegidas={semanas.map((s) => `Semana ${s}`)}
          multiple
          alElegir={alternarSemana}
        />
      )}
    </div>
  );
}
