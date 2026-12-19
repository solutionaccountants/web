import { renderOgImage } from "@/lib/og-image";

export const alt = "2026 Utah 4.45% Tax and PTET Guide from Solution Accountants LLC in Park City, Utah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "2026 Utah tax data",
    headline: "2026 Utah 4.45% Tax & PTET Guide",
    subline: "The flat rate, the December 31 PTET deadline, and the $505,000 SALT cap cliff.",
  });
}
