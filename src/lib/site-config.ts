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
  /** Visible cue on cards that link to this page. */
  cue: string;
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
  /** Visible cue on cards that link to this page. */
  cue: string;
  slug: string;
  href: string;
  /** Short place name used in the breadcrumb and schema. */
  name: string;
  /** Link text for the footer, llms.txt, and cross-links. */
  label: string;
  summary: string;
}

/** An industry landing page under /industries. */
export interface IndustryPage {
  /** Visible cue on cards that link to this page. */
  cue: string;
  slug: string;
  href: string;
  /** Short name used in the breadcrumb and schema. */
  name: string;
  /** Keyword-specific link text for the hub, footer, llms.txt, and cross-links. */
  label: string;
  summary: string;
}

/** A long-form guide under /resources. */
export interface Resource {
  /** Visible cue on cards that link to this page. */
  cue: string;
  href: string;
  label: string;
  summary: string;
}

/**
 * A place named in the JSON-LD areaServed list. Use "Place" for an
 * unincorporated community such as Kimball Junction, which is not a city.
 */
export interface ServedArea {
  name: string;
  type: "City" | "AdministrativeArea" | "Place";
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
  industries: readonly IndustryPage[];
  resources: readonly Resource[];
  /** Free interactive tools under /tools. */
  tools: readonly Resource[];
}

/**
 * The brand image served from /public. It is the logo and image in the
 * JSON-LD business and service nodes, so every node points at one file.
 * Social share cards are separate: src/app/opengraph-image.tsx and
 * twitter-image.tsx render 1200x630 PNGs, with page-specific versions beside
 * the PTET guide, the PTET calculator, and the S-Corp calculator. They embed
 * this logo.
 */
export const BRAND_IMAGE_PATH = "/logo.png";

/**
 * Utah's flat income tax rate. It is the same for individuals, corporations,
 * and the pass-through entity (TC-75) election. Source: 2026 S.B. 60, which
 * applies to tax years beginning on or after January 1, 2026.
 * Check this every spring, after the legislative session.
 */
export const UTAH_INCOME_TAX = { rate: "4.45%", year: 2026 } as const;

/*
 * ===================== EDIT PRICING HERE =====================
 * PRICING_TIERS is the one place to change a starting rate. Every figure
 * flows from here to /pricing, the package comparison table, the service
 * pages, the pricing FAQs and their structured data, and llms.txt.
 *
 * To change a rate:
 *   1. Edit startingAt (whole dollars, no "$" or commas).
 *   2. Use startingAt: null for a "Custom quote" card.
 *   3. Never change an id: pages look tiers up by id.
 *   4. Run npm run generate:llms, or npm run build, to refresh llms.txt.
 *
 * The five headline packages and their current starting rates:
 *   Personal Tax Filing & Planning ............. individual-tax, $175/mo
 *   Business Tax Compliance & Strategy ......... business-tax-planning, $325/mo
 *   Monthly Bookkeeping & QuickBooks Management  bookkeeping-essentials, $450/mo
 *   QuickBooks Cleanup & Catch-Up .............. cleanup-project, $1,200 one-time
 *   Fractional CFO & Cash Flow Advisory ........ fractional-cfo, $2,500/mo
 * ==============================================================
 */
export const PRICING_TIERS: readonly PricingGroup[] = [
  {
    id: "bookkeeping",
    name: "Monthly Bookkeeping & QuickBooks Management",
    summary:
      "One flat monthly fee, set by transaction volume, number of accounts, and number of entities.",
    tiers: [
      {
        id: "bookkeeping-essentials",
        name: "Monthly Bookkeeping & QuickBooks Management",
        // Owner-set starting rate for monthly bookkeeping.
        startingAt: 450,
        period: "/mo",
        priceNote: "Flat monthly fee",
        bestFor: "Owner-operated businesses with one entity and steady activity.",
        scope: [
          "Bank and credit card reconciliations in QuickBooks or Xero",
          "Monthly Profit & Loss and Balance Sheet",
          "Utah sales tax readiness each filing period",
          "Tax-ready books at year end",
        ],
        serviceSlug: "bookkeeping",
      },
      {
        id: "bookkeeping-growth",
        name: "Growth Bookkeeping",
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
    name: "QuickBooks Cleanup & Catch-Up",
    summary:
      "A fixed-fee project to bring your books current, quoted upfront after the Free Tax and Books Review.",
    tiers: [
      {
        id: "cleanup-project",
        name: "QuickBooks Cleanup & Catch-Up",
        // Owner-set starting fee for a cleanup project.
        startingAt: 1200,
        period: " one-time",
        priceNote: "Fixed fee quoted upfront after the Free Tax and Books Review",
        bestFor: "Businesses months behind, or with a QuickBooks file no one trusts.",
        scope: [
          "Quote based on months behind and number of accounts",
          "Historical bank, card, and loan reconciliations",
          "Duplicates, undeposited funds, and miscoded items corrected",
          "Tax-ready statements for your return or your lender",
        ],
        serviceSlug: "bookkeeping-cleanup",
      },
    ],
  },
  {
    id: "tax",
    name: "Tax Filing & Year-Round Strategy",
    summary:
      "Planning and preparation priced together, so asking a question before a decision never costs extra.",
    tiers: [
      {
        id: "individual-tax",
        name: "Personal Tax Filing & Planning",
        // Owner-set starting rate for personal tax.
        startingAt: 175,
        period: "/mo",
        priceNote: "Or one annual engagement fee",
        bestFor:
          "Park City executives, equity holders, and filers with income in more than one state.",
        scope: [
          "Federal, Utah, and other state individual returns",
          "RSU, stock option, and K-1 reporting and projections",
          "Rental and short-term rental property schedules",
          "Estimated payment plan for the year ahead",
        ],
        serviceSlug: "individual-high-earner-tax",
      },
      {
        id: "business-tax-planning",
        name: "Business Tax Compliance & Year-Round Strategy",
        // Owner-set starting rate for business tax.
        startingAt: 325,
        period: "/mo",
        priceNote: "Or one annual engagement fee",
        bestFor: "S-Corps, partnerships, and LLCs that want a plan before year end.",
        scope: [
          "Form 1120-S or 1065 business return, with owner K-1s",
          "Quarterly estimated tax projections",
          "Utah PTET election modeling before December 31",
          "Direct coordination with your QuickBooks or Xero books",
        ],
        serviceSlug: "tax-planning-preparation",
        badge: "Most requested",
      },
    ],
  },
  {
    id: "advisory",
    name: "Fractional CFO & Cash Flow Advisory",
    summary:
      "Senior financial leadership on a flat monthly fee, for owners who need forecasts and decisions, not just reports.",
    tiers: [
      {
        id: "fractional-cfo",
        name: "Fractional CFO & Cash Flow Advisory",
        // Owner-set starting rate for fractional CFO work.
        startingAt: 2500,
        period: "/mo",
        priceNote: "Flat monthly fee, scoped in writing",
        bestFor: "Established businesses planning growth, financing, or a major decision.",
        scope: [
          "13-week rolling cash flow forecast",
          "KPI dashboard with a monthly review meeting",
          "Pricing and margin analysis",
          "Entity, capital, lender, and investor strategy",
        ],
        serviceSlug: "business-accounting-advisory",
      },
    ],
  },
];

/** The promise behind every price. Shown on /pricing and the service pages. */
export const ENGAGEMENT_PROMISE =
  "Every engagement begins with a Free Tax and Books Review and a fixed, written scope, so there is never a surprise hourly bill.";

/**
 * Every service page, in the order the menus list them. Names double as the
 * anchor text in the header, footer, and services hub, so keep them specific.
 */
export const SERVICE_OFFERS: readonly Service[] = [
  {
    slug: "bookkeeping",
    href: "/services/bookkeeping",
    cue: "Explore monthly bookkeeping",
    name: "Monthly Bookkeeping & Financial Reporting",
    summary:
      "We keep your books accurate and current, then deliver clear monthly reports you can use to run the business.",
    deliverables: [
      "Monthly bank and credit card reconciliations",
      "Transaction categorization and general ledger maintenance",
      "Monthly profit and loss, balance sheet, and cash flow statements",
      "Utah sales tax readiness and tax-ready books at year end",
    ],
    kind: "core",
  },
  {
    slug: "tax-planning-preparation",
    href: "/services/tax-planning-preparation",
    cue: "Explore Utah tax planning and PTET",
    name: "Utah Tax Planning, PTET & Multi-State Compliance",
    summary:
      "We plan federal and Utah taxes during the year, model the Utah PTET election, and file business and multi-state returns from clean books.",
    deliverables: [
      "Federal and Utah business returns, including 1120-S, 1065, and K-1s",
      "Utah PTET election modeling and SALT cap planning",
      "Quarterly estimated tax projections",
      "Multi-state residency, nexus, and S-Corp salary reviews",
    ],
    kind: "core",
  },
  {
    slug: "business-accounting-advisory",
    href: "/services/business-accounting-advisory",
    cue: "Explore fractional CFO advisory",
    name: "Fractional CFO & Cash Flow Advisory",
    summary:
      "We act as your part-time CFO: 13-week cash flow forecasts, KPI dashboards, margin analysis, and lender-ready reporting.",
    deliverables: [
      "13-week rolling cash flow forecasting",
      "KPI dashboards and monthly review meetings",
      "Pricing and margin analysis",
      "Entity, capital, lender, and investor reporting",
    ],
    kind: "core",
  },
  {
    slug: "payroll-compliance",
    href: "/services/payroll-compliance",
    cue: "Explore payroll and compliance",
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
    cue: "Explore QuickBooks cleanup",
    name: "QuickBooks Cleanup & Catch-Up Bookkeeping",
    summary:
      "We repair messy QuickBooks Online, QuickBooks Desktop, or Xero files and catch up months of books to reconciled, tax-ready numbers for a fixed project fee.",
    deliverables: [
      "Free diagnostic and a fixed-scope cleanup proposal upfront",
      "Month-by-month bank, credit card, and loan reconciliations",
      "Chart of accounts restructuring, duplicate, and owner-draw corrections",
      "Tax-ready statements and a monthly bookkeeping handoff",
    ],
    kind: "focused",
  },
  {
    slug: "individual-high-earner-tax",
    href: "/services/individual-high-earner-tax",
    cue: "Explore high-earner tax planning",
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
];

export const siteConfig: SiteConfig = {
  name: "Solution Accountants LLC",
  url: "https://solutionaccountants.com",
  tagline: "Park City bookkeeping, tax, and advisory",
  description:
    "Our Park City, Utah CPA firm handles monthly bookkeeping, tax planning, advisory, and payroll for businesses across Summit County, the Wasatch Back, and the Salt Lake Valley.",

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
    "Snyderville Basin",
    "Deer Valley",
    "Heber City",
    "Midway",
    "Kamas",
    "Summit County",
    "Wasatch County",
    "Salt Lake City",
    "Draper",
    "Lehi",
    "Salt Lake Valley",
  ],

  areaServed: [
    { name: "Park City", type: "City" },
    { name: "Kimball Junction", type: "Place" },
    { name: "Heber City", type: "City" },
    { name: "Midway", type: "City" },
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

  services: SERVICE_OFFERS,

  locations: [
    {
      slug: "park-city",
      href: "/locations/park-city",
      cue: "Explore Park City accounting",
      name: "Park City",
      label: "Park City Accountant & Bookkeeping",
      summary:
        "Bookkeeping, tax planning, and advisory from our Kimball Junction office for seasonal hospitality businesses, second-home and short-term rental owners, and multi-state residents in Old Town, Deer Valley, Snyderville, Prospector, Silver Springs, and Park Meadows.",
    },
    {
      slug: "salt-lake-city",
      href: "/locations/salt-lake-city",
      cue: "Explore Salt Lake City accounting",
      name: "Salt Lake City",
      label: "Salt Lake City Small Business Accounting",
      summary:
        "Monthly close, QuickBooks cleanup, fractional CFO support, and multi-entity S-Corp tax planning for growing companies in Downtown Salt Lake City, Sugar House, Murray, Sandy, Draper, and the Lehi tech corridor.",
    },
    {
      slug: "heber-city-wasatch-back",
      href: "/locations/heber-city-wasatch-back",
      cue: "Explore Wasatch Back accounting",
      name: "Heber City & Wasatch Back",
      label: "Heber City & Wasatch Back Accounting",
      summary:
        "QuickBooks cleanup, job costing, and S-Corp and PTET tax planning for custom home builders, trades, ranch and land owners, and local service businesses in Heber City, Midway, Daniel, Charleston, Kamas, and Coalville.",
    },
  ],

  industries: [
    {
      slug: "construction-contractors",
      href: "/industries/construction-contractors",
      cue: "Explore contractor accounting",
      name: "Construction & Contractors",
      label: "Construction Accounting & Contractor Bookkeeping",
      summary:
        "QuickBooks job costing, WIP schedules, progress billing, subcontractor 1099 compliance, and Section 179 equipment planning for Utah builders and trades.",
    },
    {
      slug: "real-estate-short-term-rentals",
      href: "/industries/real-estate-short-term-rentals",
      cue: "Explore rental property accounting",
      name: "Real Estate & Short-Term Rentals",
      label: "Short-Term Rental & Real Estate Investor Accounting",
      summary:
        "Property-level Airbnb and VRBO bookkeeping, transient room and sales tax readiness, cost segregation coordination, material participation records, and multi-property K-1 accounting.",
    },
    {
      slug: "tech-founders-saas",
      href: "/industries/tech-founders-saas",
      cue: "Explore SaaS startup accounting",
      name: "Tech Founders & SaaS",
      label: "Tech Founder & SaaS Startup Accounting",
      summary:
        "RSU, ISO, and NSO tax planning, 83(b) awareness, multi-state remote payroll, SaaS deferred revenue bookkeeping, R&D credit coordination, and 13-week runway models.",
    },
  ],

  resources: [
    {
      href: "/resources/utah-business-tax-guide",
      cue: "Read the Utah tax guide",
      label: "Utah Small Business Tax & Bookkeeping Guide",
      summary: `The ${UTAH_INCOME_TAX.year} Utah flat income tax rate, the PTET election, S-Corp versus LLC, a quarterly tax and year-end close calendar, and five signs your QuickBooks or Xero file needs a cleanup.`,
    },
    {
      href: "/resources/2026-utah-small-business-tax-ptet-guide",
      cue: "Read the 2026 PTET and SALT guide",
      label: "2026 Utah Small Business Tax Rates, PTET Deadline & SALT Cap Guide",
      summary:
        "Utah's 4.45% flat rate history, the PTET election that no longer expires under 2026 H.B. 77, the December 31 payment rule, the federal SALT cap phase-out between $505,000 and $606,333 of income, and how the $40,000 SALT cap changes the PTET math for owners above $500,000 of MAGI.",
    },
    {
      href: "/resources/park-city-short-term-rental-tax-guide-2026",
      cue: "Read the Park City STR tax guide",
      label: "Park City Short-Term Rental Tax Guide for 2026",
      summary:
        "The 2026 lodging tax layers on a Park City, Deer Valley, or Canyons Village nightly rental, what Airbnb and Vrbo remit for you, nightly rental licensing, the seven-day STR tax rule, cost segregation, and Utah nonresident returns.",
    },
    {
      href: "/resources/cpa-vs-bookkeeper-utah",
      cue: "Read the CPA vs. bookkeeper guide",
      label: "CPA vs. Bookkeeper in Utah: Costs and When to Switch",
      summary:
        "A standalone bookkeeper, an in-house hire, and a bundled Utah CPA firm compared on 2026 cost, IRS representation, S-Corp and PTET planning, and cleanup risk, plus a 4-step checklist for switching firms without missing a Utah deadline.",
    },
  ],

  tools: [
    {
      href: "/tools/utah-ptet-calculator",
      cue: "Open the PTET savings calculator",
      label: "2026 Utah PTET & SALT Cap Savings Calculator",
      summary:
        "Enter your filing status, MAGI, K-1 income, and federal bracket to estimate your 2026 SALT cap, the 4.45% Utah PTET payment due by December 31, and the federal tax it could save.",
    },
    {
      href: "/tools/utah-s-corp-tax-calculator",
      cue: "Open the S-Corp savings calculator",
      label: "2026 Utah S-Corp Tax Savings Calculator",
      summary:
        "Enter your projected net profit, a reasonable owner salary, and your filing status to compare 2026 self-employment tax as an LLC with S-Corp payroll tax, net of payroll and 1120-S costs.",
    },
  ],

  // Starting rates live in PRICING_TIERS, above.
  pricingTiers: PRICING_TIERS,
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
  ...siteConfig.industries.map(({ label, href }) => ({ label, href })),
  { label: "Utah Small Business Tax Guides & Resources", href: "/resources" },
  ...siteConfig.resources.map(({ label, href }) => ({ label, href })),
  ...siteConfig.tools.map(({ label, href }) => ({ label, href })),
  ...siteConfig.legal,
];

/**
 * Links for the header services menu, the mobile menu, and the footer:
 * every service page by its full, keyword-specific name, then pricing.
 */
export const serviceMenu: readonly NavLink[] = [
  ...siteConfig.services.map(({ name, href }) => ({ label: name, href })),
  { label: "Transparent Pricing & Monthly Packages", href: "/pricing" },
];

/** Looks up a service by slug. Throws on a typo. */
export function getService(slug: string): Service {
  const service = siteConfig.services.find((item) => item.slug === slug);
  if (!service) throw new Error(`Unknown service slug: ${slug}`);
  return service;
}

/** Looks up a resource guide by its path. Throws on a typo. */
export function getResource(href: string): Resource {
  const resource = siteConfig.resources.find((item) => item.href === href);
  if (!resource) throw new Error(`Unknown resource path: ${href}`);
  return resource;
}

/** Looks up a free tool by its path. Throws on a typo. */
export function getTool(href: string): Resource {
  const tool = siteConfig.tools.find((item) => item.href === href);
  if (!tool) throw new Error(`Unknown tool path: ${href}`);
  return tool;
}

/** Looks up a location page by slug. Throws on a typo. */
export function getLocation(slug: string): LocationPage {
  const place = siteConfig.locations.find((item) => item.slug === slug);
  if (!place) throw new Error(`Unknown location slug: ${slug}`);
  return place;
}

/** Looks up an industry page by slug. Throws on a typo. */
export function getIndustry(slug: string): IndustryPage {
  const industry = siteConfig.industries.find((item) => item.slug === slug);
  if (!industry) throw new Error(`Unknown industry slug: ${slug}`);
  return industry;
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
