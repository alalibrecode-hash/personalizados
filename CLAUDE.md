@AGENTS.md
@CONTEXTO-ALA-LIBRE.md

# Ala Libre Personalizados — sitio de viajes a la medida

Sitio de la línea de **viajes personalizados** de Ala Libre (agencia de viajes en Puebla). Hermano del sitio
principal (`D:\alalibre`, alalibreagency.com) y del de salidas grupales: comparte marca, datos de contacto,
diseño y convenciones (ver `CONTEXTO-ALA-LIBRE.md`).

## Reglas obligatorias (siempre)

1. **Clean Architecture**: separar capas y respetar la dirección de dependencias (UI → aplicación → dominio; el
   dominio no importa nada de React/Next).
   - `domain/` — tipos y entidades puras (Destino, Itinerario, Contacto…). Sin dependencias de framework.
   - `data/` — contenido estático y repositorios (hoy archivos TS; mañana CMS/API sin tocar la UI).
   - `lib/` — funciones puras de aplicación (p. ej. `buildWhatsAppUrl`), sin UI.
   - `components/ui/` — primitivas reutilizables sin lógica de negocio.
   - `components/sections/` — bloques de página que componen primitivas y reciben datos por props.
   - `app/` — solo rutas, layouts y metadata; ensambla secciones, no contiene lógica ni estilos ad hoc.
   - Lo que ya existe en `app/components/` (pantalla de carga) se puede mover a esta estructura al crecer.
2. **Clean Code**: nombres descriptivos, funciones/componentes pequeños con una sola responsabilidad, sin
   duplicación, sin números o colores mágicos (usar tokens), TypeScript estricto sin `any`.
3. **Reutilizar componentes**: antes de crear uno nuevo, buscar en `components/ui` y `components/sections`. Si un
   patrón aparece dos veces, extraerlo a componente. Las variantes se manejan con props, no copiando archivos.

## Forma de trabajo

- Cuando el usuario pide un cambio puntual, **solo implementar el código**: sin rondas de diseño, sin proponer
  alternativas ni capturas de revisión. Verificar con `tsc`, `eslint` y `npm run build`.
- No cambiar diseños que el usuario no pidió tocar.
- No hacer commit ni push sin que el usuario lo pida.
- Responder siempre en español.

## Diseño

- Estética: minimalista con inspiración china y un toque barroco (ornamento fino y contenido, nunca recargado).
- Colores (tokens en `app/globals.css`, nunca hex sueltos en componentes):
  - Principal `#00002e` (ink / navy)
  - Secundario `#e5ebf5` (mist)
  - Terciario `#0aa8c6` (jade / aqua)
- Usar la skill **impeccable** (`/impeccable …`) para trabajo de UI/UX: `PRODUCT.md` (y `DESIGN.md` cuando
  exista) son la fuente de verdad de producto y diseño.
- Logos: `D:\alalibre\public\images\isotipo-blanco.webp` (sobre fondos oscuros) e `isotipo-azul.webp` (sobre
  claros); en alta resolución, `D:\alalibre\assets\logos\1.png` (blanco) y `2.png` (azul marino).

## Navegación, hidratación y reactividad

- SPA hidratada: **nunca** recargas completas entre secciones. Todo enlace interno usa `next/link` (un `<a href>`
  solo para enlaces externos).
- No precargar páginas completas antes del clic.
- No desmontar vistas a las que el usuario va a volver: ocultarlas (`invisible` + `inert`).
- Toda ruta enlazada debe existir (aunque sea una página "en preparación") para evitar 404.

## Rendimiento

- Imágenes: siempre `next/image`, pre-generadas en webp al tamaño en que se muestran; nunca JPG/PNG pesados en
  `public/`. Al reemplazar una imagen ya publicada, cambiarle el nombre (la caché de `/images` dura 30 días).
- Animación: GSAP. En efectos de React, toda animación va dentro de `gsap.context(...)` y la limpieza es
  `ctx.revert()`.
- Fuentes con `next/font` (self-hosted, sin CLS). Server Components por defecto; `"use client"` solo donde haya
  interacción real.
- Objetivo Lighthouse ≥ 95 en Performance, Accessibility, Best Practices y SEO.
