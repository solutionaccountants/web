/**
 * Single source of truth for brand, contact, navigation, service, and pricing data.
 *
 * Edit a value here and the whole site picks it up: footer, contact page,
 * JSON-LD, and llms.txt.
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
  /**
   * "core" services run together all year. "focused" services solve one urgent
   * or complex need, and the services page lists them in their own section.
   */
  kind: "core" | "focused";
}

export interface PricingTier {
  /** Stable key used by pages and FAQs. Do not change it when editing prices. */
  id: string;
  name: string;
  /** Whole dollars, or null to show "Custom quote". */
  startingAt: number | null;
  /** Billing period shown after the price. Ignored when startingAt is null. */
  period: "/mo" | " one-time" | "/year";
  /** Short line under the price. */
  priceNote: string;
  bestFor: string;
  /** What the price covers, including transaction volume. */
  scope: readonly string[];
  /** Slug of the service page with the full details. */
  serviceSlug: string;
  /** Highlights the card and shows this label on it. */
  badge?: string;
}

export interface PricingGroup {
  id: string;
  name: string;
  summary: string;
  tiers: readonly PricingTier[];
}

/** A local landing page under /locations. */
export interface LocationPage {
  slug: string;
  href: string;
  /** Short place name used in the breadcrumb and schema. */
  name: string;
  /** Link text for the footer, llms.txt, and cross-links. */
  label: string;
  summary: string;
}

/** A long-form guide under /resources. */
export interface Resource {
  href: string;
  label: string;
  summary: string;
}

/** A place named in the JSON-LD areaServed list. */
export interface ServedArea {
  name: string;
  type: "City" | "AdministrativeArea";
}

export interface SiteConfig {
  /** Legal name, used everywhere the firm is named. */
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
  /** Office coordinates, taken from the Google Business Profile pin. */
  geo: { latitude: number; longitude: number };
  phone: string;
  /** "tel:" link for the phone number. */
  phoneHref: string;
  /** Phone number in the format used by the JSON-LD. */
  phoneSchema: string;
  email: string;
  /** Office hours as shown to visitors, for example "Monday to Friday, 9 to 5". */
  hours: string;
  /** The same hours in schema.org format, for the JSON-LD. Change both together. */
  openingHours: string;
  bookingUrl: string;
  /** Google Business Profile, used for directions and in the JSON-LD. */
  googleBusinessProfileUrl: string;
  /**
   * Official profiles of this firm, for the JSON-LD sameAs list. They tie the
   * site to Solution Accountants LLC of Park City, Utah, USA, and keep search
   * engines from confusing it with any other firm that shares the name.
   */
  sameAs: readonly string[];
  /** Places shown to visitors, in the footer, service area card, and llms.txt. */
  serviceAreas: readonly string[];
  /** Cities and counties listed in the JSON-LD areaServed. */
  areaServed: readonly ServedArea[];
  targetClients: readonly string[];
  cta: NavLink;
  nav: readonly NavLink[];
  legal: readonly NavLink[];
  services: readonly Service[];
  pricingTiers: readonly PricingGroup[];
  locations: readonly LocationPage[];
  resources: readonly Resource[];
}

/**
 * Utah's flat income tax rate. It is the same for individuals, corporations,
 * and the pass-through entity (TC-75) election. Source: 2026 S.B. 60, which
 * applies to tax years beginning on or after January 1, 2026.
 * Check this every spring, after the legislative session.
 */
export const UTAH_INCOME_TAX = { rate: "4.45%", year: 2026 } as const;

export const siteConfig: SiteConfig = {
  name: "Solution Accountants LLC",
  url: "https://solutionaccountants.com",
  tagline: "Park City bookkeeping, tax, and advisory",
  description:
    "Our Park City, Utah accounting team handles monthly bookkeeping, tax planning, advisory, and payroll for businesses across Summit County, the Wasatch Back, and the Salt Lake Valley.",

  address: {
    streetAddress: "1090 Center Dr",
    city: "Park City",
    state: "UT",
    postalCode: "84098",
    country: "US",
  },
  geo: { latitude: 40.7193744, longitude: -111.539098 },
  phone: "(435) 625-3200",
  phoneHref: "tel:+14356253200",
  phoneSchema: "+1-435-625-3200",
  email: "info@solutionaccountants.com",
  hours: "Monday to Friday, 8 AM to 6 PM",
  openingHours: "Mo-Fr 08:00-18:00",
  bookingUrl: "https://calendly.com/solution-accountants/30min",
  googleBusinessProfileUrl: "https://maps.app.goo.gl/4tgGmC3yaEP7fCys8",

  // Add the LinkedIn company page (and any other official profile) here once
  // it exists. List only profiles the firm controls.
  sameAs: [
    "https://www.google.com/maps?cid=17727958270254970679",
    "https://www.google.com/search?kgmid=/g/11w_wk42tn",
  ],

  serviceAreas: [
    "Park City",
    "Kimball Junction",
    "Snyderville",
    "Deer Valley",
    "Heber City",
    "Summit County",
    "Salt Lake City",
    "Draper",
    "Lehi",
    "Salt Lake Valley",
  ],

  areaServed: [
    { name: "Park City", type: "City" },
    { name: "Heber City", type: "City" },
    { name: "Salt Lake City", type: "City" },
    { name: "Summit County", type: "AdministrativeArea" },
    { name: "Wasatch County", type: "AdministrativeArea" },
    { name: "Salt Lake County", type: "AdministrativeArea" },
  ],

  targetClients: [
    "Small and mid-sized businesses",
    "Owner-operated companies",
    "Self-employed professionals",
    "High-earning individuals, founders, and investors",
  ],

  cta: { label: "Free Tax and Books Review", href: "/free-review" },

  nav: [
    { label: "Services", href: "/services" },
    { label: "Pricing", href: "/pricing" },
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
      kind: "core",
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
      kind: "core",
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
      kind: "core",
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
      kind: "core",
    },
    {
      slug: "bookkeeping-cleanup",
      href: "/services/bookkeeping-cleanup",
      name: "Bookkeeping Cleanup & Catch-Up",
      summary:
        "We bring QuickBooks or Xero files that are months behind back to reconciled, tax-ready books for a fixed project fee.",
      deliverables: [
        "Diagnostic of your file with a fixed quote upfront",
        "Month-by-month historical reconciliations",
        "Correction of duplicates and misposted transactions",
        "Tax-ready financial statements and a monthly close handoff",
      ],
      kind: "focused",
    },
    {
      slug: "individual-high-earner-tax",
      href: "/services/individual-high-earner-tax",
      name: "High-Earner & Multi-State Individual Tax",
      summary:
        "We plan and prepare complex personal returns for founders, executives, and investors with income from several states or entities.",
      deliverables: [
        "Federal, Utah, and other state individual returns",
        "RSU, stock option, and bonus tax projections",
        "K-1 tracking across partnerships and S-Corps",
        "Rental and short-term rental property reporting",
      ],
      kind: "focused",
    },
  ],

  locations: [
    {
      slug: "park-city",
      href: "/locations/park-city",
      name: "Park City",
      label: "Park City & Summit County",
      summary:
        "Bookkeeping, tax, and advisory for seasonal hospitality, short-term rentals, local service businesses, and multi-state high earners in Park City, Old Town, Kimball Junction, the Snyderville Basin, and Deer Valley.",
    },
    {
      slug: "heber-city",
      href: "/locations/heber-city",
      name: "Heber City",
      label: "Heber City & Midway",
      summary:
        "Job costing, contractor 1099 compliance, payroll, and tax planning for trades, custom home builders, and family-owned businesses in Heber City, Midway, and Wasatch County.",
    },
    {
      slug: "salt-lake-city",
      href: "/locations/salt-lake-city",
      name: "Salt Lake City",
      label: "Salt Lake City & the Wasatch Front",
      summary:
        "Multi-entity LLC and S-Corp accounting, Utah PTET planning, equity compensation tax, and cloud-first QuickBooks and Xero advisory for Salt Lake City, Sugar House, Millcreek, Holladay, Draper, and Sandy.",
    },
  ],

  resources: [
    {
      href: "/resources/utah-business-tax-guide",
      label: "Utah Small Business Tax & Bookkeeping Guide",
      summary: `The ${UTAH_INCOME_TAX.year} Utah flat income tax rate, the PTET election, S-Corp versus LLC, a quarterly tax and year-end close calendar, and five signs your QuickBooks or Xero file needs a cleanup.`,
    },
  ],

  /*
   * ======================= EDIT PRICING HERE =======================
   * These figures appear on /pricing, on the service pages, in the pricing
   * FAQs and their structured data, and in llms.txt. Confirm every number
   * before launch. To change one:
   *   1. Edit startingAt (whole dollars, no "$" or commas).
   *   2. Use startingAt: null for a "Custom quote" card.
   *   3. Run npm run generate:llms, or npm run build, to refresh llms.txt.
   * Scope bullets describe transaction volume in words. Add exact limits here
   * if the firm decides to publish them.
   * =================================================================
   */
  pricingTiers: [
    {
      id: "bookkeeping",
      name: "Monthly Bookkeeping & Reporting",
      summary:
        "One flat monthly fee, set by transaction volume, number of accounts, and number of entities.",
      tiers: [
        {
          id: "bookkeeping-essentials",
          name: "Essentials",
          startingAt: 450,
          period: "/mo",
          priceNote: "Flat monthly fee",
          bestFor: "Owner-operated businesses with one entity and simple activity.",
          scope: [
            "Light, steady monthly transaction volume",
            "Bank and credit card reconciliations in QuickBooks or Xero",
            "Monthly Profit & Loss and Balance Sheet",
            "Tax-ready books at year end",
          ],
          serviceSlug: "bookkeeping",
        },
        {
          id: "bookkeeping-growth",
          name: "Growth",
          startingAt: 950,
          period: "/mo",
          priceNote: "Flat monthly fee",
          bestFor: "Growing businesses with staff, more accounts, or seasonal swings.",
          scope: [
            "Moderate to high monthly transaction volume",
            "Bank, card, loan, and payroll reconciliations in QuickBooks or Xero",
            "Accrual and cash reporting with a Cash Flow statement",
            "Quarterly check-in that feeds your tax projections",
          ],
          serviceSlug: "bookkeeping",
          badge: "For growing teams",
        },
        {
          id: "bookkeeping-custom",
          name: "Custom / Multi-Entity",
          startingAt: null,
          period: "/mo",
          priceNote: "Flat fee quoted after your free review",
          bestFor: "Owners with several companies, properties, or locations.",
          scope: [
            "Transaction volume scoped across every entity",
            "Separate QuickBooks or Xero books and intercompany reconciliations",
            "Reporting by entity, property, location, or job",
            "Tax coordination across all related returns and K-1s",
          ],
          serviceSlug: "bookkeeping",
        },
      ],
    },
    {
      id: "cleanup",
      name: "Bookkeeping Cleanup & Catch-Up",
      summary:
        "A fixed-scope project to bring your books current, quoted upfront after the Free Tax and Books Review.",
      tiers: [
        {
          id: "cleanup-project",
          name: "Fixed-Scope Cleanup Project",
          startingAt: 1250,
          period: " one-time",
          priceNote: "Quoted upfront after the Free Tax and Books Review",
          bestFor: "Businesses 3 to 18 months behind on QuickBooks or Xero.",
          scope: [
            "Quote based on months behind, accounts, and transaction volume",
            "Historical bank, card, and loan reconciliations",
            "Duplicates, miscoded items, and opening balances corrected",
            "Tax-ready statements for your return or your lender",
          ],
          serviceSlug: "bookkeeping-cleanup",
        },
      ],
    },
    {
      id: "tax-advisory",
      name: "Proactive Tax & Advisory Bundles",
      summary:
        "Planning and preparation priced together, so asking a question before a decision never costs extra.",
      tiers: [
        {
          id: "business-tax-planning",
          name: "Business Tax + Planning",
          startingAt: 350,
          period: "/mo",
          priceNote: "Or one annual flat fee",
          bestFor: "S-Corps, partnerships, and LLCs that want a plan before year end.",
          scope: [
            "Federal and Utah business return preparation",
            "Year-round projections and estimated payment planning",
            "Utah pass-through entity election (TC-75) review before year end",
            "Direct coordination with your QuickBooks or Xero books",
          ],
          serviceSlug: "tax-planning-preparation",
        },
        {
          id: "individual-tax",
          name: "Complex Individual & Multi-State Tax",
          startingAt: 1200,
          period: "/year",
          priceNote: "Flat annual fee, quoted by complexity",
          bestFor: "Founders, executives, and investors with more than a W-2.",
          scope: [
            "Federal, Utah, and other state individual returns",
            "RSU, stock option, and K-1 reporting",
            "Rental and short-term rental property schedules",
            "Estimated payment plan for the year ahead",
          ],
          serviceSlug: "individual-high-earner-tax",
        },
      ],
    },
  ],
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
  ...siteConfig.locations.map(({ label, href }) => ({ label, href })),
  ...siteConfig.resources.map(({ label, href }) => ({ label, href })),
  ...siteConfig.legal,
];

/** Looks up a service by slug. Throws on a typo. */
export function getService(slug: string): Service {
  const service = siteConfig.services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}

/** Looks up a location page by slug. Throws on a typo. */
export function getLocation(slug: string): LocationPage {
  const place = siteConfig.locations.find((item) => item.slug === slug);
  if (!place) throw new Error(`Unknown location slug: ${slug}`);
  return place;
}

/** Looks up a pricing tier by id, across all groups. Throws on a typo. */
export function getPricingTier(id: string): PricingTier {
  const tier = siteConfig.pricingTiers
    .flatMap((group) => group.tiers)
    .find((item) => item.id === id);
  if (!tier) throw new Error(`Unknown pricing tier: ${id}`);
  return tier;
}

/** "$450/mo", or "Custom quote" for a tier without a starting price. */
export function formatPrice({ startingAt, period }: PricingTier): string {
  return startingAt === null
    ? "Custom quote"
    : `$${startingAt.toLocaleString("en-US")}${period}`;
}

/** Absolute URL for a site path. The home page has no trailing slash. */
export function absoluteUrl(path: string): string {
  return path === "/" ? siteConfig.url : `${siteConfig.url}${path}`;
}
