import { renderOgImage } from "@/lib/og-image";

export const alt = "Solution Accountants LLC, bookkeeping, tax, and advisory in Park City and the Salt Lake Valley, Utah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Bookkeeping, tax, and advisory",
    headline: "Solution Accountants LLC",
    subline: "Monthly bookkeeping, Utah tax planning, and fractional CFO support from our Park City office.",
  });
}
