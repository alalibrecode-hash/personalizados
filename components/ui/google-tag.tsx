import Script from "next/script";

/** Prepara el dataLayer, registra gtag y avisa el inicio a GTM (sin "gtm.js" no corren los activadores de página). */
const INICIO_DATA_LAYER = [
  "window.dataLayer = window.dataLayer || [];",
  "function gtag(){dataLayer.push(arguments);}",
  "gtag('js', new Date());",
  "dataLayer.push({ 'gtm.start': new Date().getTime(), event: 'gtm.js' });",
].join(" ");

/**
 * Google Tag Manager en todas las páginas, igual que en el sitio principal. El script del contenedor carga cuando
 * la página ya terminó (`lazyOnload`) para no competir con el primer pantallazo; lo que se envíe antes espera en
 * `dataLayer`. Como la app es SPA, se carga una sola vez.
 */
export function GoogleTag({ ids }: { ids: readonly string[] }) {
  if (ids.length === 0) return null;
  return (
    <>
      <Script id="google-tag-init" strategy="afterInteractive">
        {INICIO_DATA_LAYER}
      </Script>
      {ids.map((id) => (
        <Script key={id} id={`google-tag-${id}`} src={`https://www.googletagmanager.com/gtm.js?id=${id}`} strategy="lazyOnload" />
      ))}
    </>
  );
}
