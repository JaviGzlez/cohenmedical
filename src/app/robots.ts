import type { MetadataRoute } from "next";
import { site, shopEnabled } from "@/lib/site";

export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/", disallow: shopEnabled ? ["/tienda/carrito", "/tienda/cuenta"] : ["/tienda"] }, sitemap: `${site.url}/sitemap.xml` };
}
