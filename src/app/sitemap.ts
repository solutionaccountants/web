import type { MetadataRoute } from "next";
import { absoluteUrl, sitePages } from "@/lib/site-config";

// lastModified is omitted on purpose: we have no real per-page edit dates, and
// search engines discount sitemaps whose dates change on every build.
export default function sitemap(): MetadataRoute.Sitemap {
  return sitePages.map((page) => ({ url: absoluteUrl(page.href) }));
}
