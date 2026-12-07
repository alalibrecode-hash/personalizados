"use client";

import { type KeyboardEvent, useId, useState } from "react";
import type { Sugerencia } from "@/lib/buscador";
import { Resaltar } from "./resaltar";

type Props = {
  etiqueta: string;
  ejemplo: string;
  /** Mensaje cuando no hay resultados. */
  vacio: string;
  elegidos: readonly string[];
  buscar: (texto: string) => readonly Sugerencia[];
  alAlternar: (valor: string) => void;
};

/** Campo que sugiere mientras se escribe; lo elegido queda como etiquetas que se pueden quitar. */
export function Buscador({ etiqueta, ejemplo, vacio, elegidos, buscar, alAlternar }: Props) {
  const id = useId();
  const [texto, setTexto] = useState("");
  const [activa, setActiva] = useState(0);
  const sugerencias = buscar(texto);
  const abierta = sugerencias.length > 0;
  const idOpcion = (i: number) => `${id}-opcion-${i}`;

  const escribir = (valor: string) => {
    setTexto(valor);
    setActiva(0);
  };
  const elegir = (valor: string) => {
    alAlternar(valor);
    escribir("");
  };
  const alTeclear = (evento: KeyboardEvent) => {
    if (evento.key === "Escape") return escribir("");
    if (!abierta) return;
    const salto = { ArrowDown: 1, ArrowUp: -1 }[evento.key];
    if (salto) setActiva((activa + salto + sugerencias.length) % sugerencias.length);
    else if (evento.key === "Enter") elegir(sugerencias[activa].valor);
    else return;
    evento.preventDefault();
  };

  return (
    <div className="buscador">
      {elegidos.length > 0 && (
        <div className="buscador__elegidos">
          {elegidos.map((valor) => (
            <button key={valor} type="button" aria-label={`Quitar ${valor}`} onClick={() => alAlternar(valor)}>
              {valor}
              <svg viewBox="0 0 12 12" aria-hidden="true">
                <path d="M2 2l8 8M10 2l-8 8" />
              </svg>
            </button>
          ))}
        </div>
      )}
      <div className="campo buscador__campo">
        <label htmlFor={id}>{etiqueta}</label>
        <input
          id={id}
          role="combobox"
          aria-expanded={abierta}
          aria-controls={`${id}-lista`}
          aria-activedescendant={abierta ? idOpcion(activa) : undefined}
          aria-autocomplete="list"
          autoComplete="off"
          placeholder={ejemplo}
          value={texto}
          onChange={(e) => escribir(e.target.value)}
          onKeyDown={alTeclear}
          onBlur={() => escribir("")}
        />
        <ul id={`${id}-lista`} role="listbox" aria-label={etiqueta} className="buscador__lista" hidden={!abierta}>
          {sugerencias.map(({ valor, nombre, pista }, i) => (
            <li
              key={valor}
              id={idOpcion(i)}
              role="option"
              aria-selected={i === activa}
              onPointerDown={(e) => e.preventDefault()} // conserva el foco en el campo
              onClick={() => elegir(valor)}
            >
              <Resaltar nombre={nombre} texto={texto} />
              {pista && <span className="buscador__pista">{pista}</span>}
            </li>
          ))}
        </ul>
        {texto.trim() && !abierta && <p role="status">{vacio}</p>}
      </div>
    </div>
  );
}
