import type { MetadataRoute } from "next";
import { legalLinks, navigation, site } from "@/const/site";
import { articles } from "@/content/articles";
import { publishedCaseStudies } from "@/content/case-studies";
import { services } from "@/content/services";

export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const baseUrl = site.url;
  return [
    ...[...navigation, ...legalLinks].map(({ href }) => ({ url: new URL(href, baseUrl).href })),
    ...services.map(({ slug }) => ({ url: new URL(`/services/${slug}`, baseUrl).href })),
    ...articles.map(({ slug, publishedAt }) => ({ url: new URL(`/insights/${slug}`, baseUrl).href, lastModified: publishedAt })),
    ...publishedCaseStudies.map(({ slug }) => ({ url: new URL(`/case-studies/${slug}`, baseUrl).href })),
  ];
}
