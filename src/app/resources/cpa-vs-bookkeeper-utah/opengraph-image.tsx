import { renderOgImage } from "@/lib/og-image";

export const alt = "CPA vs. Bookkeeper in Utah, a 2026 comparison guide from Solution Accountants LLC in Park City, Utah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "2026 Utah comparison guide",
    headline: "CPA vs. Bookkeeper in Utah",
    subline: "Costs, IRS representation, cleanup risk, and a 4-step checklist to switch firms cleanly.",
  });
}
