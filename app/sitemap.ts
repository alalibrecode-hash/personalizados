import type { MetadataRoute } from "next";
import { SITIO_URL, ULTIMA_ACTUALIZACION } from "@/data/seo";

/** Por ahora el sitio es una sola página pública. */
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITIO_URL, lastModified: ULTIMA_ACTUALIZACION, changeFrequency: "monthly", priority: 1 }];
}
