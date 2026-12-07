import { ICONOS_REDES } from "@/components/ui/iconos-redes";
import { LogoIsotipo } from "@/components/ui/logo/logo";
import { AGENCIA_CONTACTO } from "@/data/agencia";
import { WHATSAPP } from "@/data/contacto";
import { SITIOS, TERMINOS_Y_PRIVACIDAD } from "@/data/sitios";
import { formatearTelefono } from "@/lib/telefono";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

const EXTERNO = { target: "_blank", rel: "noopener noreferrer" } as const;

/** El año se calcula una vez y queda en caché: la página sigue siendo estática. */
async function AnioActual() {
  "use cache";
  return new Date().getFullYear();
}

/**
 * Pie de página, igual al del sitio principal: arriba el logo con el lema, los otros sitios y las redes; abajo,
 * centrados, WhatsApp, dirección, horario, aviso legal y el año. Todos son enlaces rastreables.
 */
export function PiePagina() {
  const { nombre, lema, direccion, horario, redes } = AGENCIA_CONTACTO;
  const whatsapp = buildWhatsAppUrl(WHATSAPP.numero, WHATSAPP.saludoPersonalizados);

  return (
    <footer className="pie-pagina">
      <div className="pie-pagina__arriba">
        <div className="pie-pagina__marca">
          <LogoIsotipo claro className="pie-pagina__logo" />
          <p>{lema}</p>
        </div>

        <nav aria-label="Pie de página">
          <ul className="pie-pagina__menu">
            {Object.values(SITIOS).map(({ texto, href }) => (
              <li key={href}>
                <a href={href}>{texto}</a>
              </li>
            ))}
          </ul>
        </nav>

        <ul aria-label="Redes sociales" className="pie-pagina__redes">
          {redes.map(({ red, nombre: nombreRed, href }) => {
            const Icono = ICONOS_REDES[red];
            return (
              <li key={red}>
                <a href={href} aria-label={nombreRed} {...EXTERNO}>
                  <Icono className="pie-pagina__icono" />
                </a>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="pie-pagina__abajo">
        <ul aria-label="Contacto y horario" className="pie-pagina__datos">
          <li>
            <a href={whatsapp} {...EXTERNO}>
              {`WhatsApp y teléfono: ${formatearTelefono(WHATSAPP.numero)}`}
            </a>
          </li>
          <li>{direccion}</li>
          <li>{horario}</li>
          <li>
            <a href={TERMINOS_Y_PRIVACIDAD}>Términos y privacidad</a>
          </li>
        </ul>
        <p className="pie-pagina__derechos">
          © <AnioActual /> {nombre}
        </p>
      </div>
    </footer>
  );
}
