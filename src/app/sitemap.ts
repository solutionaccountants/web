import type { MetadataRoute } from "next";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

// lastModified is omitted on purpose: we have no real per-page edit dates, and
// search engines discount sitemaps whose dates change on every build.
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    siteConfig.cta.href,
    ...siteConfig.nav.map((link) => link.href),
    ...siteConfig.services.map((service) => service.href),
    ...siteConfig.legal.map((link) => link.href),
  ];

  return [...new Set(paths)].map((path) => ({ url: absoluteUrl(path) }));
}
