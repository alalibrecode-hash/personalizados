"use client";

import { type FormEvent, useState } from "react";
import { Campo } from "@/components/ui/campo";
import { ciudadesSegunTipos } from "@/data/tipos-viaje";
import { armarRuta, repartirDias, type Ruta } from "@/domain/ruta";
import type { DatosContacto } from "@/domain/solicitud";
import { CiudadesRuta } from "./ciudades-ruta";
import { MapaRuta } from "./mapa-ruta";
import { usePaises } from "./use-paises";

type Estado = "listo" | "enviando" | "enviado" | "error";

type Props = {
  titulo: string;
  descripcion: string;
  paises: readonly string[];
  /** Tipos de viaje elegidos. */
  tipos: readonly string[];
  /** Ciudades que pidió visitar. */
  ciudades: readonly string[];
  dias: number | null;
  /** Actividades que se quitaron de la ruta. */
  quitadas: readonly string[];
  whatsapp: (rutas: readonly Ruta[]) => string;
  terminos: string;
  alAlternarActividad: (clave: string) => void;
  alVolver: () => void;
  enviar: (datos: DatosContacto, rutas: readonly Ruta[], esBot: boolean) => Promise<void>;
};

function leerDatos(campos: FormData): DatosContacto {
  const texto = (nombre: string) => String(campos.get(nombre) ?? "").trim();
  return { nombre: texto("nombre"), telefono: texto("telefono"), correo: texto("correo") };
}

/** Última hoja: título, ruta con sus actividades, los datos que faltan por llenar y el botón al centro. */
export function HojaFinal(props: Props) {
  const { titulo, descripcion, paises, tipos, ciudades, dias, quitadas, whatsapp, terminos } = props;
  const { alAlternarActividad, alVolver, enviar } = props;
  const datos = usePaises(paises);
  // Sin país o sin días no se supone nada: no hay ruta.
  const diasPorPais = repartirDias(dias ?? 0, paises.length);
  const rutas = (dias === null ? [] : datos)?.map((d, i) =>
    armarRuta(d, { elegidas: ciudades, tipos, dias: diasPorPais[i], ciudades: ciudadesSegunTipos(tipos) }),
  );
  const [activa, setActiva] = useState(0);
  const ruta = rutas?.[activa];
  const [estado, setEstado] = useState<Estado>("listo");

  const alEnviar = async (evento: FormEvent<HTMLFormElement>) => {
    evento.preventDefault();
    const campos = new FormData(evento.currentTarget);
    setEstado("enviando");
    try {
      await enviar(leerDatos(campos), rutas ?? [], campos.has("botcheck"));
      setEstado("enviado");
    } catch {
      setEstado("error");
    }
  };

  if (estado === "enviado") {
    return (
      <div className="hoja-final hoja-final--enviada" role="status">
        <h2 id="preguntas-titulo">¡Gracias!</h2>
        <p>Recibimos tu viaje. Un asesor te contactará con tu cotización.</p>
      </div>
    );
  }

  return (
    <form className="hoja-final" onSubmit={alEnviar}>
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />
      <div className="hoja-final__titulo">
        <h2 id="preguntas-titulo">{titulo}</h2>
        <p>{descripcion}</p>
      </div>
      <div className="hoja-final__ruta">
        {rutas && rutas.length > 1 && (
          <div className="pestanas">
            {rutas.map(({ pais }, i) => (
              <button key={pais} type="button" aria-pressed={i === activa} onClick={() => setActiva(i)}>
                {pais}
              </button>
            ))}
          </div>
        )}
        {!rutas && <p role="status">Armando tu ruta…</p>}
        {rutas?.length === 0 && <p>Un asesor arma tu ruta contigo.</p>}
        {rutas && ruta && dias !== null && (
          <>
            <MapaRuta {...ruta} forma="ancho" />
            <MapaRuta {...ruta} forma="alto" />
            <CiudadesRuta
              ruta={ruta}
              dias={diasPorPais[activa]}
              quitadas={quitadas}
              alAlternar={alAlternarActividad}
            />
          </>
        )}
      </div>
      <div className="hoja-final__datos">
        <h3>Llena tus datos para recibir el precio</h3>
        <Campo etiqueta="Nombre *">
          {(id) => <input id={id} name="nombre" autoComplete="name" placeholder="Escribe tu nombre" required />}
        </Campo>
        <Campo etiqueta="Teléfono *">
          {(id) => (
            <input id={id} name="telefono" type="tel" autoComplete="tel" placeholder="222 000 0000" required />
          )}
        </Campo>
        <Campo etiqueta="Correo *">
          {(id) => (
            <input id={id} name="correo" type="email" autoComplete="email" placeholder="ejemplo@gmail.com" required />
          )}
        </Campo>
        <label className="hoja-final__terminos">
          <input type="checkbox" required />
          <span>
            Acepto los{" "}
            <a href={terminos} target="_blank" rel="noopener noreferrer">
              términos y el aviso de privacidad
            </a>
          </span>
        </label>
      </div>
      <div className="hoja-final__accion">
        <button type="submit" className="boton-lleno" disabled={estado === "enviando"}>
          {estado === "enviando" ? "Enviando…" : "Solicitar cotización"}
        </button>
        <div className="hoja-final__otras">
          <button type="button" className="boton-enlace" onClick={alVolver}>
            Atrás
          </button>
          <a className="boton-enlace" href={whatsapp(rutas ?? [])} target="_blank" rel="noopener noreferrer">
            Mandar por WhatsApp
          </a>
        </div>
        <p role="alert">{estado === "error" && "No pudimos enviarlo. Inténtalo de nuevo o mándalo por WhatsApp."}</p>
      </div>
    </form>
  );
}
