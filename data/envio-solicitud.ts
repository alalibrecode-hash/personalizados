import { MARCA } from "./marca";
import type { DatosContacto, Respuesta } from "@/domain/solicitud";

const ENDPOINT = "https://api.web3forms.com/submit";

type Envio = {
  datos: DatosContacto;
  /** Lo contestado en las preguntas. */
  resumen: readonly Respuesta[];
  /** Campo trampa: solo lo llenan los bots y Web3Forms lo descarta. */
  esBot: boolean;
};

/** Manda la solicitud al correo de la agencia con Web3Forms. Falla si no se pudo enviar. */
export async function enviarSolicitud({ datos, resumen, esBot }: Envio): Promise<void> {
  const clave = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  if (!clave) throw new Error("Falta NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY en el entorno.");

  const respuesta = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      access_key: clave,
      subject: `Solicitud de cotización ${MARCA.nombre} — ${datos.nombre}`,
      from_name: MARCA.nombre,
      botcheck: esBot,
      name: datos.nombre,
      email: datos.correo,
      Teléfono: datos.telefono,
      ...Object.fromEntries(resumen.map((r) => [r.titulo, r.respuesta])),
    }),
  });
  const resultado: { success?: boolean } = await respuesta.json();
  if (!respuesta.ok || !resultado.success) throw new Error("Web3Forms rechazó el envío.");
}
