import { renderOgImage } from "@/lib/og-image";

export const alt = "2026 Utah PTET and SALT Cap Calculator from Solution Accountants LLC in Park City, Utah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Free 2026 tax calculator",
    headline: "2026 Utah PTET & SALT Cap Calculator",
    subline: "Estimate your SALT cap, your 4.45% PTET payment, and your federal tax savings.",
  });
}
