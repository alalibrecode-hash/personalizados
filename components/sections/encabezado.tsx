import Link from "next/link";
import { EncabezadoFijo } from "@/components/ui/encabezado-fijo";
import { LogoIsotipo } from "@/components/ui/logo/logo";
import { SITIOS } from "@/data/sitios";

/** Menú: la garza al centro y, a cada lado, los otros sitios de la marca. */
export function Encabezado() {
  return (
    <EncabezadoFijo>
      <nav className="encabezado__nav" aria-label="Principal">
        <a className="encabezado__enlace justify-self-end" href={SITIOS.principal.href}>
          {SITIOS.principal.texto}
        </a>
        <Link href="/" className="block">
          <LogoIsotipo className="encabezado-logo" />
        </Link>
        <a className="encabezado__enlace justify-self-start" href={SITIOS.grupales.href}>
          {SITIOS.grupales.texto}
        </a>
      </nav>
    </EncabezadoFijo>
  );
}
