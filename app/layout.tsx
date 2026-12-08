import type { Metadata } from "next";
import { League_Spartan, Open_Sans } from "next/font/google";
import localFont from "next/font/local";
import { Encabezado } from "@/components/sections/encabezado";
import { PiePagina } from "@/components/sections/pie-pagina";
import { CargaVidrio } from "@/components/sections/pantalla-carga/carga-vidrio";
import { DesplazamientoSuave } from "@/components/ui/desplazamiento-suave";
import { FOTO_CARGA } from "@/data/carga";
import { MARCA } from "@/data/marca";
import { SEO, SITIO_URL } from "@/data/seo";
import { JsonLd } from "@/components/ui/json-ld";
import { ClarityTag } from "@/components/ui/clarity-tag";
import { GoogleTag } from "@/components/ui/google-tag";
import { CLARITY_ID, GTM_IDS } from "@/data/medicion";
import { servicioPersonalizados } from "@/lib/datos-estructurados";
import "./globals.css";

// Títulos
const leagueSpartan = League_Spartan({
  variable: "--font-league-spartan",
  subsets: ["latin"],
  weight: ["700"],
});

// Subtítulos: primario en negrita (700), secundario regular (400)
const glacialIndifference = localFont({
  variable: "--font-glacial",
  src: [
    { path: "./fonts/glacial-indifference-400.woff2", weight: "400", style: "normal" },
    { path: "./fonts/glacial-indifference-700.woff2", weight: "700", style: "normal" },
  ],
});

// Contenido
const openSans = Open_Sans({
  variable: "--font-open-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITIO_URL),
  alternates: { canonical: "/" },
  title: SEO.titulo,
  description: SEO.descripcion,
  keywords: [...SEO.palabrasClave],
  // Vistas previas completas en Google (fragmentos largos e imagen grande en Discover y respuestas de IA).
  robots: { index: true, follow: true, googleBot: { "max-snippet": -1, "max-image-preview": "large" } },
  openGraph: { type: "website", url: "/", locale: "es_MX", siteName: MARCA.nombre, title: SEO.titulo, description: SEO.descripcion },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es-MX"
      className={`${leagueSpartan.variable} ${glacialIndifference.variable} ${openSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <JsonLd datos={servicioPersonalizados()} />
        <DesplazamientoSuave />
        <CargaVidrio foto={FOTO_CARGA} />
        <Encabezado />
        {children}
        <PiePagina />
        <GoogleTag ids={GTM_IDS} />
        <ClarityTag id={CLARITY_ID} />
      </body>
    </html>
  );
}
