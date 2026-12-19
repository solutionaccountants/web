/** Writes public/llms.txt from src/lib/site-config.ts. */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  absoluteUrl,
  formatPrice,
  siteConfig,
  sitePages,
} from "../src/lib/site-config";

const {
  address,
  cta,
  industries,
  locations,
  pricingTiers,
  resources,
  serviceAreas,
  tools,
  services,
  targetClients,
} = siteConfig;

const bullets = (items: readonly string[]) =>
  items.map((item) => `- ${item}`).join("\n");

const location = `${address.streetAddress}, ${address.city}, ${address.state} ${address.postalCode}`;
const { phone, hours, bookingUrl } = siteConfig;

const sections = [
  `# ${siteConfig.name}`,
  `> ${siteConfig.description}`,
  `## Location and contact\n\n${bullets([
    `Office: ${location}`,
    `Website: ${siteConfig.url}`,
    `Email: ${siteConfig.email}`,
    `Phone: ${phone}`,
    `Hours: ${hours}`,
    `Google Business Profile: ${siteConfig.googleBusinessProfileUrl}`,
    `Book a meeting: ${bookingUrl}`,
  ])}`,
  `## Service areas\n\n${bullets(serviceAreas)}`,
  `## Who we serve\n\n${bullets(targetClients)}`,
  "## Services",
  ...services.map(
    (service) =>
      `### [${service.name}](${absoluteUrl(service.href)})\n\n${service.summary}\n\n${bullets(service.deliverables)}`,
  ),
  `## Local pages\n\nOur office is in Park City, Utah. These pages cover how we serve each part of our region.\n\n${locations
    .map(
      (place) =>
        `- [${place.label}](${absoluteUrl(place.href)}): ${place.summary}`,
    )
    .join("\n")}`,
  `## Industry pages\n\nDedicated pages for the industries we serve most, with their tax rules, bookkeeping methods, and pricing.\n\n${industries
    .map(
      (industry) =>
        `- [${industry.label}](${absoluteUrl(industry.href)}): ${industry.summary}`,
    )
    .join("\n")}`,
  `## Resources\n\n${resources
    .map(
      (resource) =>
        `- [${resource.label}](${absoluteUrl(resource.href)}): ${resource.summary}`,
    )
    .join("\n")}`,
  `## Free tools\n\nInteractive calculators. Each page also lists pre-calculated benchmark tables in plain HTML.\n\n${tools
    .map((tool) => `- [${tool.label}](${absoluteUrl(tool.href)}): ${tool.summary}`)
    .join("\n")}`,
  `## Pricing\n\nWe charge flat fees agreed in writing before work begins. There are no hourly invoices for quick questions. Full details: ${absoluteUrl("/pricing")}`,
  ...pricingTiers.map(
    (group) =>
      `### ${group.name}\n\n${group.summary}\n\n${bullets(
        group.tiers.map((tier) => {
          const price = formatPrice(tier);
          return `${tier.name}: ${tier.startingAt === null ? price : `starting at ${price}`}. ${tier.priceNote}. Best for: ${tier.bestFor}`;
        }),
      )}`,
  ),
  `## ${cta.label}\n\nOur Park City team reviews last year's tax return, QuickBooks or Xero ledger health, entity structure, and obvious missed deductions. You receive a written summary to keep whether you hire us or not. There is no cost and no obligation. Request one: ${absoluteUrl(cta.href)}`,
  `## All pages\n\n${bullets(sitePages.map((page) => `[${page.label}](${absoluteUrl(page.href)})`))}`,
];

const content = `${sections.join("\n\n")}\n`;

// Em-dash and en-dash, by code point, so this file contains neither.
const DASHES = [0x2014, 0x2013].map((code) => String.fromCharCode(code));
if (DASHES.some((dash) => content.includes(dash))) {
  console.error("llms.txt not written: site-config.ts contains a dash character.");
  process.exit(1);
}

const outputPath = path.join(process.cwd(), "public", "llms.txt");
mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, content);
console.log(`Wrote public/llms.txt (${content.length} characters).`);
