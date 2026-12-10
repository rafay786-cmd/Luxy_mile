import type { MetadataRoute } from "next";
import { site } from "@/const/site";

export default function robots(): MetadataRoute.Robots {
  if (!site.indexable || !site.url) return { rules: { userAgent: "*", disallow: "/" } };
  return { rules: { userAgent: "*", allow: "/", disallow: ["/api/", "/thank-you"] }, sitemap: new URL("/sitemap.xml", site.url).href };
}
