import type { NextConfig } from "next";

// Tailwind se procesa por PostCSS (postcss.config.mjs) y la compilación usa webpack (`next build --webpack`), como
// en los otros sitios de Ala Libre: el cargador de Tailwind para Turbopack abre un proceso de Node aparte y el
// hosting lo corta ("node process exited before we could connect to it").
const nextConfig: NextConfig = {
  experimental: {
    agentFeedback: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
};

export default nextConfig;
