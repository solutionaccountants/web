/** Writes public/llms.txt from src/lib/site-config.ts. */
import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";
import {
  absoluteUrl,
  filled,
  siteConfig,
  sitePages,
} from "../src/lib/site-config";

const { address, cta, serviceAreas, services, targetClients } = siteConfig;

const bullets = (items: readonly string[]) =>
  items.map((item) => `- ${item}`).join("\n");

const location = [
  filled(address.streetAddress),
  address.city,
  [address.state, filled(address.postalCode)].filter(Boolean).join(" "),
]
  .filter(Boolean)
  .join(", ");

const phone = filled(siteConfig.phone);
const hours = filled(siteConfig.hours);
const bookingUrl = filled(siteConfig.bookingUrl);

const sections = [
  `# ${siteConfig.name}`,
  `> ${siteConfig.description}`,
  `## Location and contact\n\n${bullets([
    `Office: ${location}`,
    `Website: ${siteConfig.url}`,
    `Email: ${siteConfig.email}`,
    ...(phone ? [`Phone: ${phone}`] : []),
    ...(hours ? [`Hours: ${hours}`] : []),
    `Google Business Profile: ${siteConfig.googleProfileUrl}`,
    ...(bookingUrl ? [`Book a meeting: ${bookingUrl}`] : []),
  ])}`,
  `## Service areas\n\n${bullets(serviceAreas)}`,
  `## Who we serve\n\n${bullets(targetClients)}`,
  "## Services",
  ...services.map(
    (service) =>
      `### [${service.name}](${absoluteUrl(service.href)})\n\n${service.summary}\n\n${bullets(service.deliverables)}`,
  ),
  `## ${cta.label}\n\nOur Park City team reviews last year's tax return, QuickBooks or Xero ledger health, entity structure, and obvious missed deductions. You receive a written summary to keep whether you hire us or not. There is no cost and no obligation. Request one: ${absoluteUrl(cta.href)}`,
  `## All pages\n\n${bullets(sitePages.map((page) => `[${page.label}](${absoluteUrl(page.href)})`))}`,
];

const content = `${sections.join("\n\n")}\n`;

if (content.includes("\u2014")) {
  console.error("llms.txt not written: site-config.ts contains an em-dash.");
  process.exit(1);
}

const outputPath = path.join(process.cwd(), "public", "llms.txt");
mkdirSync(path.dirname(outputPath), { recursive: true });
writeFileSync(outputPath, content);
console.log(`Wrote public/llms.txt (${content.length} characters).`);
