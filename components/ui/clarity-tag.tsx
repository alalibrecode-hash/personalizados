import Script from "next/script";

/**
 * Microsoft Clarity (mapas de calor y grabación de sesiones), en todas las páginas, igual que en el sitio principal.
 * Carga tras la hidratación (`afterInteractive`) para captar la sesión sin bloquear el primer pantallazo. Como la app
 * es SPA, se carga una sola vez. Es el snippet oficial de Clarity, con el id recibido por props.
 */
export function ClarityTag({ id }: { id: string }) {
  if (!id) return null;
  return (
    <Script id="clarity-init" strategy="afterInteractive">
      {`(function(c,l,a,r,i,t,y){c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);})(window,document,"clarity","script","${id}");`}
    </Script>
  );
}
