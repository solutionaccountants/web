import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  // The managed AGENTS.md rules block contains em-dashes, which this repo bans.
  agentRules: false,
  poweredByHeader: false,
  // URLs never end in a slash. The built-in slash redirect is a 308 that runs
  // before ours, which would chain "/about-us/" through "/about-us" to
  // "/about". The rules below handle slashes instead, in one 301 hop.
  trailingSlash: false,
  skipTrailingSlashRedirect: true,
  async redirects() {
    // Paths from the retired WordPress site that are still indexed. They are
    // kept only as redirect sources, so old links land on a live page.
    // ":path*" also matches zero segments, so "/old" and "/old/a/b" both match.
    const legacy: [source: string, destination: string][] = [
      ["/about-us", "/about"],
      ["/contact-us", "/contact"],
      ["/mckinney/:path*", "/"],
      ["/frisco/:path*", "/"],
      ["/it-services/:path*", "/services"],
      ["/bookkeeping-services", "/services/bookkeeping"],
      ["/tax-services", "/services/tax-planning-preparation"],
      ["/park-city-cpa", "/locations/park-city"],
      ["/services/accounting-services", "/services/business-accounting-advisory"],
      ["/services/tax-preparation", "/services/tax-planning-preparation"],
      ["/services/payroll", "/services/payroll-compliance"],
      // Short keyword slugs for existing pages. Each topic has one live URL,
      // so these never create a second page competing for the same search.
      ["/services/quickbooks-cleanup", "/services/bookkeeping-cleanup"],
      ["/services/fractional-cfo", "/services/business-accounting-advisory"],
      ["/services/tax-planning", "/services/tax-planning-preparation"],
      ["/services/utah-tax-planning", "/services/tax-planning-preparation"],
      // The Heber City page moved when it grew to cover the whole Wasatch Back.
      ["/locations/heber-city", "/locations/heber-city-wasatch-back"],
      // Guides live under /resources. These catch links to the /guides path.
      ["/guides", "/resources"],
      [
        "/guides/park-city-short-term-rental-tax-guide-2026",
        "/resources/park-city-short-term-rental-tax-guide-2026",
      ],
      ["/guides/cpa-vs-bookkeeper-utah", "/resources/cpa-vs-bookkeeper-utah"],
    ];
    return [
      // One canonical host: https://solutionaccountants.com. Vercel already
      // upgrades http to https before a request reaches this app.
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.solutionaccountants.com" }],
        destination: "https://solutionaccountants.com/:path*",
        statusCode: 301,
      },
      ...legacy.flatMap(([source, destination]) =>
        [source, `${source}/`].map((from) => ({
          source: from,
          destination,
          statusCode: 301 as const,
        })),
      ),
      // Any other path with a trailing slash goes to the same path without it.
      {
        source: "/:path+/",
        destination: "/:path+",
        statusCode: 301,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value: "camera=(), microphone=(), geolocation=()",
          },
        ],
      },
    ];
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
