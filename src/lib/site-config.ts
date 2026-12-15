/**
 * Single source of truth for brand, contact, navigation, and service data.
 *
 * Values in the form "[INSERT ...]" are placeholders. Replace them here and the
 * whole site picks them up. Until then, isPlaceholder() keeps them out of public
 * output (footer, JSON-LD, llms.txt), and `npm run audit:seo` lists them.
 */

export interface NavLink {
  label: string;
  href: string;
}

export interface Service {
  slug: string;
  href: string;
  name: string;
  summary: string;
  deliverables: readonly string[];
}

export interface SiteConfig {
  name: string;
  url: string;
  tagline: string;
  description: string;
  address: {
    streetAddress: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
  };
  phone: string;
  email: string;
  /** Office hours as shown to visitors, for example "Monday to Friday, 9 to 5". */
  hours: string;
  /** The same hours in schema.org format, for the JSON-LD. Change both together. */
  openingHours: string;
  bookingUrl: string;
  /** Google Business Profile, used for directions and in the JSON-LD. */
  googleProfileUrl: string;
  serviceAreas: readonly string[];
  targetClients: readonly string[];
  cta: NavLink;
  nav: readonly NavLink[];
  legal: readonly NavLink[];
  services: readonly Service[];
  credit: NavLink;
}

export const siteConfig: SiteConfig = {
  name: "Solution Accountants LLC",
  url: "https://solutionaccountants.com",
  tagline: "Park City bookkeeping, tax, and advisory",
  description:
    "Our Park City accounting team handles monthly bookkeeping, tax planning, advisory, and payroll for businesses across Summit County and the Greater Salt Lake Area.",

  address: {
    streetAddress: "1090 Center Drive",
    city: "Park City",
    state: "UT",
    postalCode: "84098",
    country: "US",
  },
  phone: "(435) 625-3200",
  email: "info@solutionaccountants.com",
  hours: "Monday to Friday, 8 AM to 6 PM",
  openingHours: "Mo-Fr 08:00-18:00",
  bookingUrl: "https://calendly.com/solution-accountants/30min",
  googleProfileUrl: "https://maps.app.goo.gl/4tgGmC3yaEP7fCys8",

  serviceAreas: [
    "Park City",
    "Summit County",
    "Heber City",
    "Greater Salt Lake Area",
  ],

  targetClients: [
    "Small and mid-sized businesses",
    "Owner-operated companies",
    "Self-employed professionals",
  ],

  cta: { label: "Free Tax & Books Review", href: "/free-review" },

  nav: [
    { label: "Services", href: "/services" },
    { label: "Industries", href: "/industries" },
    { label: "About", href: "/about" },
    { label: "Contact", href: "/contact" },
  ],

  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms of Service", href: "/terms" },
  ],

  services: [
    {
      slug: "bookkeeping",
      href: "/services/bookkeeping",
      name: "Monthly Bookkeeping & Financial Reporting",
      summary:
        "We keep your books accurate and current, then deliver clear monthly reports you can use to run the business.",
      deliverables: [
        "Monthly bank and credit card reconciliations",
        "Transaction categorization and general ledger maintenance",
        "Monthly profit and loss, balance sheet, and cash flow statements",
        "Catch-up and cleanup of prior period books",
      ],
    },
    {
      slug: "tax-planning-preparation",
      href: "/services/tax-planning-preparation",
      name: "Proactive Tax Planning & Preparation",
      summary:
        "We plan ahead for federal and Utah taxes during the year, then prepare and file your returns from clean books.",
      deliverables: [
        "Federal and Utah business and individual tax returns",
        "Year-round tax planning and projections",
        "Quarterly estimated tax calculations",
        "Entity structure and deduction review",
      ],
    },
    {
      slug: "business-accounting-advisory",
      href: "/services/business-accounting-advisory",
      name: "Business Accounting & Advisory",
      summary:
        "We turn your financial data into practical guidance on cash flow, pricing, and growth decisions.",
      deliverables: [
        "Cash flow forecasting and budgeting",
        "Financial performance review meetings",
        "Key metric tracking and reporting",
        "Accounting system setup and process improvement",
      ],
    },
    {
      slug: "payroll-compliance",
      href: "/services/payroll-compliance",
      name: "Payroll & Compliance Solutions",
      summary:
        "We run payroll on schedule and keep federal and Utah filings on track.",
      deliverables: [
        "Payroll processing and direct deposit",
        "Federal and Utah payroll tax filings",
        "Year-end W-2 and 1099 preparation",
        "Utah sales tax filings",
      ],
    },
  ],

  credit: {
    label: "Website by Metra Networks",
    href: "https://metranetworks.com",
  },
};

/**
 * Every public page, once each. The sitemap and llms.txt are built from this,
 * and `npm run audit:seo` fails if it stops matching the pages in src/app.
 */
export const sitePages: readonly NavLink[] = [
  { label: "Home", href: "/" },
  siteConfig.cta,
  ...siteConfig.nav,
  ...siteConfig.services.map(({ name, href }) => ({ label: name, href })),
  ...siteConfig.legal,
];

/** Looks up one of the four core services by slug. Throws on a typo. */
export function getService(slug: string): Service {
  const service = siteConfig.services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}

/** True while a config value is still an unfilled "[INSERT ...]" placeholder. */
export function isPlaceholder(value: string): boolean {
  return value.startsWith("[INSERT");
}

/** Returns the value, or undefined while it is still a placeholder. */
export function filled(value: string): string | undefined {
  return isPlaceholder(value) ? undefined : value;
}

/** Absolute URL for a site path. The home page has no trailing slash. */
export function absoluteUrl(path: string): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}

/** "tel:" link for a phone number as displayed. */
export function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}
