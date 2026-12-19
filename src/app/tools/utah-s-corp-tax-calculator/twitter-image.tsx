import { renderOgImage } from "@/lib/og-image";

export const alt = "2026 Utah S-Corp Tax Savings Calculator from Solution Accountants LLC in Park City, Utah";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Free 2026 tax calculator",
    headline: "2026 Utah S-Corp Tax Savings Calculator",
    subline: "Compare LLC self-employment tax with S-Corp payroll tax on a reasonable salary.",
  });
}
