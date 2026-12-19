/**
 * Shared 1200x630 share card for opengraph-image and twitter-image routes.
 * Colors match the design tokens in src/app/globals.css.
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { BRAND_IMAGE_PATH, siteConfig } from "@/lib/site-config";

export const OG_SIZE = { width: 1200, height: 630 };

const COLORS = {
  ink: "#0F172A",
  paper: "#FFFFFF",
  accent: "#44725D",
  accentStrong: "#2F4629",
  onDark: "#F8FAFC",
  onDarkMuted: "#CBD5E1",
  onDarkAccent: "#A7CDB9",
};

interface OgImageInput {
  /** Small label above the headline. */
  eyebrow: string;
  headline: string;
  /** One line under the headline. */
  subline: string;
}

type OgFont = {
  name: string;
  data: ArrayBuffer;
  weight: 400 | 700;
  style: "normal";
};

// The site's own typefaces: Plus Jakarta Sans for headings, Inter for body.
const FONT_REQUESTS = [
  { name: "Plus Jakarta Sans", family: "Plus+Jakarta+Sans", weight: 700 },
  { name: "Inter", family: "Inter", weight: 400 },
  { name: "Inter", family: "Inter", weight: 700 },
] as const;

/**
 * Loads TrueType files from Google Fonts. The CSS API returns TrueType URLs
 * when the request does not come from a browser. A font that fails to load is
 * skipped, so the card still renders in the built-in fallback font.
 */
async function loadFont({ name, family, weight }: (typeof FONT_REQUESTS)[number]) {
  try {
    const css = await fetch(
      `https://fonts.googleapis.com/css2?family=${family}:wght@${weight}`,
    ).then((response) => response.text());
    const url = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/)?.[1];
    if (!url) return [];
    const data = await fetch(url).then((response) => response.arrayBuffer());
    return [{ name, data, weight, style: "normal" } satisfies OgFont];
  } catch {
    return [];
  }
}

let fontsPromise: Promise<OgFont[]> | undefined;
const loadFonts = () =>
  (fontsPromise ??= Promise.all(FONT_REQUESTS.map(loadFont)).then((sets) => sets.flat()));

async function logoDataUrl() {
  const file = path.join(process.cwd(), "public", BRAND_IMAGE_PATH);
  const data = await readFile(file);
  return `data:image/png;base64,${data.toString("base64")}`;
}

export async function renderOgImage({ eyebrow, headline, subline }: OgImageInput) {
  const [logo, fonts] = await Promise.all([logoDataUrl(), loadFonts()]);
  const heading = "Plus Jakarta Sans, Inter";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: COLORS.accentStrong,
          color: COLORS.onDark,
          fontFamily: "Inter",
          padding: "56px 72px",
          borderTop: `14px solid ${COLORS.onDarkAccent}`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              backgroundColor: COLORS.paper,
              borderRadius: 14,
              padding: "14px 22px",
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={logo} width={248} height={65} alt="" />
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              color: COLORS.onDarkMuted,
              letterSpacing: 1,
            }}
          >
            Park City &amp; Salt Lake Valley, Utah
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 26,
              fontWeight: 700,
              color: COLORS.onDarkAccent,
              textTransform: "uppercase",
              letterSpacing: 3,
            }}
          >
            {eyebrow}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 18,
              fontFamily: heading,
              fontSize: 68,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: -1.5,
              maxWidth: 1040,
            }}
          >
            {headline}
          </div>
          <div
            style={{
              display: "flex",
              marginTop: 22,
              fontSize: 30,
              lineHeight: 1.35,
              color: COLORS.onDarkMuted,
              maxWidth: 1000,
            }}
          >
            {subline}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", fontFamily: heading, fontSize: 28, fontWeight: 700 }}>
            {siteConfig.name}
          </div>
          <div
            style={{
              display: "flex",
              backgroundColor: COLORS.onDarkAccent,
              color: COLORS.ink,
              fontSize: 28,
              fontWeight: 700,
              padding: "14px 28px",
              borderRadius: 10,
            }}
          >
            {siteConfig.cta.label}
          </div>
        </div>
      </div>
    ),
    // An empty list would replace the built-in fallback font, so omit it.
    fonts.length > 0 ? { ...OG_SIZE, fonts } : OG_SIZE,
  );
}
