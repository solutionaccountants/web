import { execFileSync } from "node:child_process";
import type { MetadataRoute } from "next";
import { absoluteUrl, sitePages } from "@/lib/site-config";

// sitePages lists live pages only, so redirects, /api, and other utility
// routes never reach the sitemap. `npm run audit:seo` keeps it in step with
// the page.tsx files in src/app.

/** True when git history is complete enough to date each file. */
function hasFullHistory(): boolean {
  try {
    return (
      execFileSync("git", ["rev-parse", "--is-shallow-repository"], {
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      }).trim() === "false"
    );
  } catch {
    return false;
  }
}

/** Date of the last commit that changed the page's own file. */
function lastCommitDate(href: string): Date | undefined {
  const file = `src/app${href === "/" ? "" : href}/page.tsx`;
  try {
    const iso = execFileSync("git", ["log", "-1", "--format=%cI", file], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "ignore"],
    }).trim();
    return iso ? new Date(iso) : undefined;
  } catch {
    return undefined;
  }
}

// Dates come from git, so they change only when a page really changes. In a
// shallow clone every file would look new, so the dates are left out instead
// of being wrong. On Vercel, set VERCEL_DEEP_CLONE=true to get full history.
export default function sitemap(): MetadataRoute.Sitemap {
  const dated = hasFullHistory();
  return sitePages.map((page) => ({
    url: absoluteUrl(page.href),
    lastModified: dated ? lastCommitDate(page.href) : undefined,
  }));
}
