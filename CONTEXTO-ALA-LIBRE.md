# Contexto de Ala Libre (compartido con el sitio principal)

Datos reales y decisiones ya tomadas en el sitio principal (`D:\alalibre`, alalibreagency.com). Este proyecto es
el sitio de **viajes personalizados**. Todo lo de aquí ya está confirmado por la agencia salvo lo marcado como
**pendiente**: no inventar cifras, reseñas, testimonios ni certificaciones.

## La agencia

- **Marca:** Ala Libre. Razón social del registro: ALA DELUXE SAS DE CV.
- **Lema:** "Tus alas, tu destino" (versión larga: "ALA LIBRE: Tus alas y tu destino").
- **Especialidad:** destinos que suelen intimidar por idioma, cultura, logística o distancia (China es el producto
  estrella; también Japón, India, Jordania, Rusia, Mongolia, Sudáfrica y más).
- **Países que ya visitamos:** Brasil, Canadá, China, Colombia, Costa Rica, Francia, Guatemala, India, Italia,
  Japón, Jordania, México, Perú, Rusia, Sudáfrica, Turquía.

## Contacto y números

| Dato | Valor |
|---|---|
| WhatsApp y teléfono | +52 221 120 1356 (para enlaces `wa.me`: `522211201356`) |
| Dirección | Plaza La Joya, San Andrés Cholula, Puebla, MX |
| Horario | Lun a vie 8:00 – 17:00 · Sáb 9:00 – 15:00 |
| Instagram | https://www.instagram.com/alalibreagency/ |
| Facebook | https://www.facebook.com/alalibreagency/ |
| TikTok | https://www.tiktok.com/@alalibreagency |

**Contacto principal:** WhatsApp con mensaje prellenado. En los cuatro sitios todos los mensajes empiezan igual, para que la agencia sepa que vienen del sitio web: "¡Hola! Visité su sitio web y me interesan sus servicios. ¿Me podrían enviar información sobre {tema}?" (p. ej. "sus viajes personalizados", "su viaje grupal a China «Martín Pescador»"). En el código: `pedirInformacion(tema)` y `mensajeDelSitio(petición)` en `lib/whatsapp.ts`.

**Enfoque SEO de cada sitio (para no competir entre ellos):** principal = agencia en México especializada en China, Jordania y Rusia; grupales = viajes en grupo con salidas confirmadas y precios; personalizados = viajes a la medida; Ala Deluxe = viajes de lujo privados. Los cuatro usan el mismo `@id` de la agencia en JSON-LD: `https://alalibreagency.com/#agencia`.

## Distintivos y registros (reales)

- **Registro Nacional de Turismo (RNT):** No. 4211194164 · inscrito desde 30/06/2023 · vigencia 21/03/2027 ·
  "Prestador de servicios turísticos · Agencia de viajes". Verificable en www.gob.mx/sectur.
- **Distintivo "M" · Programa Moderniza** (Sectur): folio 22988 · emisión 22-julio-2025 · expiración 22-julio-2027.
- **Queer Destinations Committed.**
- Las imágenes limpias de los tres están en `D:\alalibre\public\images\nosotros\distintivos\`. Nunca recrear un
  documento oficial con IA generativa (cambia números, QR y firma): solo limpiar la foto real.

## Sitios de la marca

| Sitio | URL | Proyecto |
|---|---|---|
| Principal | https://alalibreagency.com | `D:\alalibre` |
| Salidas grupales | https://grupales.alalibreagency.com | `D:\PAGINA ALA LIBRE\alalibre` |
| Ala Deluxe (lujo) | https://aladeluxe.alalibreagency.com | — |
| Personalizados (Ala Medida) | https://personalizados.alalibreagency.com | este proyecto |

En el sitio principal, la categoría Personalizados todavía no enlaza a un sitio propio: cuando este se publique,
agregar su URL en `data/content.ts` del principal (`site: { href, cta }`, igual que Grupales y Ala Deluxe).

## Viajes personalizados: textos ya aprobados

- **Frase:** "Tu ruta, tu ritmo, tu presupuesto".
- **Descripción:** "Tu propio viaje, a tu ritmo y con el presupuesto que tengas: armamos contigo el itinerario, con
  fechas, rutas y hoteles según tu estilo."
- **Cierre:** "Diseñamos tu viaje personalizado contigo" — "Cuéntanos a dónde quieres ir, cuándo y con qué
  presupuesto: un asesor de Ala Libre arma tu itinerario a la medida."
- **Lo que incluye ("Viajes privados"):** Fechas flexibles · Rutas diseñadas a medida · Hoteles según el estilo del
  viajero · Recomendaciones reales, no "lugares de moda".
- **Lo que distingue a la agencia (todas las formas de viajar):** Guías de habla hispana · Auriculares en los
  recorridos, según el tour · Apoyo humano durante todo el viaje · Gastronomía auténtica, sin comisiones turísticas ·
  Soporte antes, durante y después del viaje. Remate: "Preferimos calidad antes que volumen."
- **Filosofía:** "No buscamos ser la agencia más barata. Buscamos ser una de las más memorables."

## Decisiones de texto (respetarlas)

- **Pagos:** se dice "Plan de pagos". Nada de "meses sin intereses" ni "tarjeta de crédito": el medio de pago se
  escribe solo "Tarjeta". No se acepta efectivo. Medios: transferencia o depósito (SPEI) y tarjeta.
- **Guías:** "Guía en español (sujeto a disponibilidad)" / "Guías de habla hispana". No prometer español en todo.
- **Visas:** no ofrecer "Apoyo con visas".
- **Lujo:** "Hoteles de más de 5 estrellas" (no "ultra lujo").
- **Equipo:** sin edades. El área de ventas se llama "Diseñadoras de viajes" (puesto: "Diseñadora de viajes").
- **Nunca** publicar ni enlazar el PDF del programa "Tarro Canelo".

## Equipo (por si se muestra)

Dirección: Fausto Vega Zárate (CEO), Rodrigo Emmanuel Madrigal Nava (Asistente de Dirección), Mariana De Jesús
Pérez (Abogada Interna). Diseñadoras de viajes: Keyla López, Laura Luna, Eréndira Vega, Andrea Fernández.
Atención al cliente: Adriana Gpe. González Chávez (Coordinadora), Yuleine Yoselin Hernández Muñoz, Paulina Juárez.
Operaciones: Jazmín Cuetlach Valiente. Marketing: Avigdor Jiménez R. (Líder), Joanna Sarmiento A. (Diseñadora
Gráfica), Isaac Gochis (Filmmaker Junior), Armando Salazar (Encargado de Sistemas). Administración: Lorena Abigail
Cobel Barroeta (Coordinadora Financiera), Lorena Olmos Ortiz, Abraham Juárez, Heriberto Acosta (Contador).
Fotos recortadas (fondo transparente) en `D:\alalibre\public\images\nosotros\equipo\`.

## Marketing y medición

- **Google Tag Manager:** contenedor `GTM-KQC3HM3W` (en el principal se puede reemplazar con `NEXT_PUBLIC_GTM_ID`;
  vacío lo desactiva). Se carga con `next/script` en `lazyOnload`.
- **Eventos al `dataLayer`** (GTM decide a qué etiquetas van): `click_whatsapp`, `generate_lead`,
  `view_destination`, `view_trip`, `purchase`. Ver `D:\alalibre\lib\analytics.ts` (`trackEvent`, `isWhatsAppUrl`).
- **Formulario de contacto:** Web3Forms, sin servidor propio. La clave va solo en `.env.local` como
  `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (ya copiada aquí) y, para publicar, como secreto del repo en GitHub Actions.
  Nunca escribirla en el código ni en commits.

## SEO e IA (convenciones del principal)

- Un título y una descripción únicos por página, centralizados en un archivo de datos (en el principal,
  `data/seo.ts`): de ahí salen el sitemap, `llms.txt` y las migas de pan.
- **Un solo `<h1>` por página.**
- **Sitemap** con `lastModified` en todas las URLs, fecha puesta a mano al publicar (no `new Date()`).
- **`robots.txt`** con `Content-Signal: search=yes, ai-input=yes, ai-train=no` (escrito a mano: el
  `MetadataRoute.Robots` de Next no admite esa directiva).
- **`llms.txt`** con formato llmstxt.org: H1, cita con el resumen, texto libre y secciones H2 que solo contienen
  listas `- [nombre](url): nota`.
- **Datos estructurados** JSON-LD (TravelAgency con dirección, teléfono, redes en `sameAs`). Solo datos reales.
- **Pie de página** en todas las páginas, con enlaces rastreables a contacto (WhatsApp) y a términos y privacidad.

## Publicación y rendimiento

- El principal se publica en **Hostinger como sitio estático** (`output: "export"`): una GitHub Action compila y
  sube `out/` a la rama `deploy`, que Hostinger copia a `public_html`. `public/.htaccess` da URLs limpias, HTTPS y
  caché. Sin `cacheComponents` (choca con la exportación estática).
- **Imágenes:** siempre webp pre-generadas al tamaño en que se muestran (`images.unoptimized`); nunca JPG/PNG
  pesados en `public/`.
- **Caché de 30 días en `/images`:** al reemplazar una foto, **cambiarle el nombre** (p. ej. `-2026`); si no, quien
  ya visitó el sitio sigue viendo la vieja.

## Pendientes conocidos

- Cifra real para "[X] viajeros desde [AÑO]" (cuarto punto de confianza del banner).
- Confirmar si el anticipo de las salidas es $5,000 o $15,000 MXN, y los plazos del plan de pagos.
- Texto legal de términos y aviso de privacidad.
- Área y puesto exacto de Paulina Juárez; biografías del nuevo personal.
- Si la reseña de Armando De Anda se puede usar.
