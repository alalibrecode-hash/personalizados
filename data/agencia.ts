import type { DatosAgencia } from "@/domain/contacto";

/** Datos confirmados de la agencia (ver CONTEXTO-ALA-LIBRE.md), los mismos del sitio principal. */
export const AGENCIA_CONTACTO: DatosAgencia = {
  nombre: "Ala Libre",
  lema: "Tus alas, tu destino",
  direccion: "Plaza La Joya, San Andrés Cholula, Puebla, MX",
  horario: "Lun a vie 8:00 – 17:00 · Sáb 9:00 – 15:00",
  redes: [
    { red: "instagram", nombre: "Instagram", href: "https://www.instagram.com/alalibreagency/" },
    { red: "facebook", nombre: "Facebook", href: "https://www.facebook.com/alalibreagency/" },
    { red: "tiktok", nombre: "TikTok", href: "https://www.tiktok.com/@alalibreagency" },
  ],
};
