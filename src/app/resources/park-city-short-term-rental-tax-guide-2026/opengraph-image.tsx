import { renderOgImage } from "@/lib/og-image";

export const alt = "Park City Short-Term Rental Tax Guide for 2026 from Solution Accountants LLC in Park City, Utah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "2026 Park City lodging tax data",
    headline: "Park City Short-Term Rental Tax Guide",
    subline: "Lodging tax layers, nightly rental licenses, and the seven-day STR rule for 2026.",
  });
}
