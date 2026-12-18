import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/site-config";

// Search and AI answer crawlers we want indexing every public page. Each one
// gets its own group so a crawler that only reads its named group still sees
// the full rules.
const CRAWLERS = [
  "*",
  "Googlebot",
  "OAI-SearchBot",
  "GPTBot",
  "PerplexityBot",
  "ClaudeBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: CRAWLERS.map((userAgent) => ({
      userAgent,
      // Built CSS, JS, and optimized images stay crawlable, because Google
      // needs them to render the page. The longer Allow rules win over the
      // shorter /_next/ Disallow.
      allow: ["/", "/_next/static/", "/_next/image"],
      disallow: ["/api/", "/_next/"],
    })),
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
