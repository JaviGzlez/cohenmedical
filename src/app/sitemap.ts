import type { MetadataRoute } from "next";
import { site, shopEnabled } from "@/lib/site";
import { categories, products } from "@/lib/catalog";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = ["", "/aparatologia", "/montaje-de-clinicas", "/servicio-tecnico", "/quienes-somos", "/contacto"];
  const shop = shopEnabled
    ? ["/tienda", "/tienda/ofertas", ...categories.map((c) => `/tienda/${c.slug}`), ...products.map((p) => `/tienda/producto/${p.slug}`)]
    : [];
  return [...base, ...shop].map((p) => ({ url: `${site.url}${p}`, lastModified: new Date() }));
}
