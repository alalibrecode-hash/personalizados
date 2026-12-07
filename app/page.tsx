import { GuiaViaje } from "@/components/sections/guia-viaje";
import { Portada } from "@/components/sections/portada/portada";
import { SolicitudViaje } from "@/components/sections/solicitud/solicitud-viaje";
import { TiposViaje } from "@/components/sections/tipos-viaje/tipos-viaje";
import { FOTO_CARGA } from "@/data/carga";
import { GUIA_VIAJE } from "@/data/guia-viaje";
import { PORTADA } from "@/data/portada";
import { TERMINOS_Y_PRIVACIDAD } from "@/data/sitios";
import { TIPOS_VIAJE } from "@/data/tipos-viaje";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <TiposViaje tipos={TIPOS_VIAJE} foto={FOTO_CARGA}>
        <Portada {...PORTADA} />
      </TiposViaje>
      <SolicitudViaje terminos={TERMINOS_Y_PRIVACIDAD} />
      <GuiaViaje {...GUIA_VIAJE} />
    </main>
  );
}
