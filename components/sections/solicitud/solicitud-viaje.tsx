"use client";

import { useState } from "react";
import { recomendarActividades } from "@/data/actividades";
import { WHATSAPP } from "@/data/contacto";
import { enviarSolicitud } from "@/data/envio-solicitud";
import { ID_CIUDADES, ID_DESTINO, ID_TIPO, PREGUNTAS } from "@/data/preguntas";
import { esPais } from "@/data/rutas";
import { SOLICITUD } from "@/data/solicitud";
import { describirRuta, type Ruta } from "@/domain/ruta";
import {
  alternarActividad,
  alternarOpcion,
  conservarCiudades,
  escribirTexto,
  resumir,
  type Solicitud,
  SOLICITUD_VACIA,
} from "@/domain/solicitud";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { HojaFinal } from "./hoja-final";
import { PreguntasViaje } from "./preguntas-viaje";
import type { Acciones } from "./tarjeta-pregunta";

/** Todo lo que recibe el asesor: respuestas y rutas con sus actividades. */
const resumirTodo = (solicitud: Solicitud, rutas: readonly Ruta[]) => [
  ...resumir(PREGUNTAS, solicitud),
  ...rutas.map((r) => ({ titulo: `Ruta en ${r.pais}:`, respuesta: describirRuta(r, solicitud.quitadas) })),
];

function enlaceWhatsApp(solicitud: Solicitud, rutas: readonly Ruta[]) {
  const lineas = resumirTodo(solicitud, rutas).map((r) => `${r.titulo} ${r.respuesta}`);
  return buildWhatsAppUrl(WHATSAPP.numero, [WHATSAPP.saludoSolicitud, ...lineas].join("\n"));
}

const paisesDe = ({ elegidas }: Solicitud) => (elegidas[ID_DESTINO] ?? []).filter(esPais);

/** Preguntas y hoja final: lo que se contesta se manda a un asesor junto con los datos de contacto. */
export function SolicitudViaje({ terminos }: { terminos: string }) {
  const [solicitud, setSolicitud] = useState(SOLICITUD_VACIA);
  const paises = paisesDe(solicitud);

  const acciones: Acciones = {
    alElegir: (pregunta, opcion) =>
      setSolicitud((s) => {
        const nueva = alternarOpcion(s, pregunta, opcion);
        return conservarCiudades(nueva, ID_CIUDADES, paisesDe(nueva));
      }),
    alEscribir: (pregunta, texto) => setSolicitud((s) => escribirTexto(s, pregunta, texto)),
    alCambiarFechas: (fechas) => setSolicitud((s) => ({ ...s, fechas })),
    alCambiarDias: (dias) => setSolicitud((s) => ({ ...s, dias })),
  };

  return (
    <PreguntasViaje
      titulo={SOLICITUD.titulo}
      descripcion={SOLICITUD.descripcion}
      fotoFinal={SOLICITUD.final.foto}
      preguntas={PREGUNTAS}
      solicitud={solicitud}
      paises={paises}
      tipos={solicitud.elegidas[ID_TIPO] ?? []}
      recomendaciones={recomendarActividades(paises)}
      acciones={acciones}
      hojaFinal={(alVolver) => (
        <HojaFinal
          titulo={SOLICITUD.final.titulo}
          descripcion={SOLICITUD.final.descripcion}
          paises={paises}
          tipos={solicitud.elegidas[ID_TIPO] ?? []}
          ciudades={solicitud.elegidas[ID_CIUDADES] ?? []}
          dias={solicitud.dias}
          quitadas={solicitud.quitadas}
          whatsapp={(rutas) => enlaceWhatsApp(solicitud, rutas)}
          terminos={terminos}
          alAlternarActividad={(clave) => setSolicitud((s) => alternarActividad(s, clave))}
          alVolver={alVolver}
          enviar={(datos, rutas, esBot) =>
            enviarSolicitud({ datos, resumen: resumirTodo(solicitud, rutas), esBot })
          }
        />
      )}
    />
  );
}
