import type { JSX } from "react";
import type { RedSocial } from "@/domain/contacto";

const TRAZO = {
  "aria-hidden": true,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.6,
  strokeLinecap: "round",
  strokeLinejoin: "round",
} as const;

function Instagram({ className }: { className?: string }) {
  return (
    <svg {...TRAZO} className={className}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r=".6" fill="currentColor" />
    </svg>
  );
}

function Facebook({ className }: { className?: string }) {
  return (
    <svg {...TRAZO} className={className}>
      <path d="M15.5 4H13a3.5 3.5 0 0 0-3.5 3.5V10H7v3.5h2.5V21H13v-7.5h2.5l.5-3.5h-3V8a1 1 0 0 1 1-1h1.5Z" />
    </svg>
  );
}

function TikTok({ className }: { className?: string }) {
  return (
    <svg {...TRAZO} className={className}>
      <path d="M13.5 3.5v11.25a3.75 3.75 0 1 1-3.75-3.75" />
      <path d="M13.5 3.5c.4 2.9 2.3 4.6 5 4.8" />
    </svg>
  );
}

/** Íconos de línea de las redes sociales (los mismos del sitio principal). */
export const ICONOS_REDES: Record<RedSocial["red"], (props: { className?: string }) => JSX.Element> = {
  instagram: Instagram,
  facebook: Facebook,
  tiktok: TikTok,
};
