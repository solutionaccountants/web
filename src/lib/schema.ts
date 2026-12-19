import type {
  AccountingService,
  Article,
  BreadcrumbList,
  FAQPage,
  Service as ServiceSchema,
  WebApplication,
  WithContext,
} from "schema-dts";
import {
  absoluteUrl,
  BRAND_IMAGE_PATH,
  siteConfig,
  type PricingTier,
  type Service,
} from "@/lib/site-config";

const CONTEXT = "https://schema.org";
const BUSINESS_ID = `${siteConfig.url}/#business`;
const BRAND_IMAGE = absoluteUrl(BRAND_IMAGE_PATH);
/** Relative price level for LocalBusiness rich results. */
const PRICE_RANGE = "$$";

/**
 * The firm as provider of a page's Service node. It points at the full
 * business node by @id and repeats its image and price range, so the
 * AccountingService on each page carries the fields search engines check.
 */
const provider = {
  "@type": "AccountingService" as const,
  "@id": BUSINESS_ID,
  name: siteConfig.name,
  image: BRAND_IMAGE,
  priceRange: PRICE_RANGE,
};

const areaServed = siteConfig.areaServed.map((area) => ({
  "@type": area.type,
  name: `${area.name}, ${siteConfig.address.state}`,
}));

const geo = {
  "@type": "GeoCoordinates" as const,
  latitude: siteConfig.geo.latitude,
  longitude: siteConfig.geo.longitude,
};

/**
 * A JSON-LD node with more than one @type. schema-dts types allow only one,
 * so the node is checked as its first type and then given the full list.
 */
export type MultiTypeNode = Omit<WithContext<AccountingService>, "@type"> & {
  "@type": readonly string[];
};

/**
 * The firm itself, typed as both AccountingService and LocalBusiness. Both are
 * schema.org subtypes of Organization, so this node is also the firm's
 * Organization entity, and articles point at it by @id.
 */
export function accountingServiceSchema(): MultiTypeNode {
  const { address } = siteConfig;

  const node: WithContext<AccountingService> = {
    "@context": CONTEXT,
    "@type": "AccountingService",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    legalName: siteConfig.name,
    url: siteConfig.url,
    logo: BRAND_IMAGE,
    image: BRAND_IMAGE,
    priceRange: PRICE_RANGE,
    description: siteConfig.description,
    disambiguatingDescription: `${siteConfig.name} is a CPA firm offering bookkeeping, tax, and advisory services at ${address.streetAddress}, ${address.city}, Utah, in the United States.`,
    email: siteConfig.email,
    telephone: siteConfig.phoneSchema,
    openingHours: siteConfig.openingHours,
    hasMap: siteConfig.googleBusinessProfileUrl,
    sameAs: [...siteConfig.sameAs],
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo,
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Accounting services",
      itemListElement: siteConfig.services.map((service) => ({
        "@type": "Offer" as const,
        itemOffered: {
          "@type": "Service" as const,
          name: service.name,
          url: absoluteUrl(service.href),
        },
      })),
    },
  };

  return { ...node, "@type": ["AccountingService", "LocalBusiness"] };
}

const BILLING_UNIT: Readonly<Record<PricingTier["period"], string | undefined>> = {
  "/mo": "MON",
  "/year": "ANN",
  " one-time": undefined,
};

/** A starting-price Offer for a tier. Tiers without a price are left out. */
function offerOf(tier: PricingTier) {
  if (tier.startingAt === null) return [];
  const unitCode = BILLING_UNIT[tier.period];
  return [
    {
      "@type": "Offer" as const,
      name: tier.name,
      url: absoluteUrl("/pricing"),
      priceCurrency: "USD",
      priceSpecification: {
        "@type": "UnitPriceSpecification" as const,
        minPrice: tier.startingAt,
        priceCurrency: "USD",
        ...(unitCode ? { unitCode } : {}),
      },
    },
  ];
}

/**
 * A service page's Service node. Its provider points at the firm's
 * AccountingService node by @id. Pass the pricing tiers shown on the page to
 * add their starting prices as offers.
 */
export function serviceSchema(
  service: Service,
  tiers: readonly PricingTier[] = [],
): WithContext<ServiceSchema> {
  const offers = tiers.flatMap(offerOf);
  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${absoluteUrl(service.href)}#service`,
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: absoluteUrl(service.href),
    image: BRAND_IMAGE,
    provider,
    areaServed,
    ...(offers.length > 0 ? { offers } : {}),
  };
}

export interface Breadcrumb {
  name: string;
  path: string;
}

/** Pass crumbs in order, starting with the home page. */
export function breadcrumbSchema(
  crumbs: readonly Breadcrumb[],
): WithContext<BreadcrumbList> {
  return {
    "@context": CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, index) => ({
      "@type": "ListItem" as const,
      position: index + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  };
}

export interface Faq {
  question: string;
  answer: string;
}

/** Only pass questions and answers that are visible on the page. */
export function faqSchema(faqs: readonly Faq[]): WithContext<FAQPage> {
  return {
    "@context": CONTEXT,
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question" as const,
      name: faq.question,
      acceptedAnswer: { "@type": "Answer" as const, text: faq.answer },
    })),
  };
}

export interface PageServiceInput {
  /** Site path of the landing page. */
  path: string;
  /** Name of the service as offered on this page. */
  name: string;
  /** One or more plain service types, such as "Bookkeeping". */
  serviceType: readonly string[];
  description: string;
  /** Places this page serves. Leave out to use the firm-wide list. */
  areas?: readonly { name: string; type?: "City" | "AdministrativeArea" }[];
  /** Who the page is for, such as "Construction contractors". */
  audience?: string;
  /** Pricing tiers linked from the page, added as starting-price offers. */
  tiers?: readonly PricingTier[];
}

/**
 * A location or industry landing page's Service node. Its provider is the
 * firm's main AccountingService node, by @id, so search engines see one
 * business at one Park City address offering this service to these places.
 */
export function pageServiceSchema(
  input: PageServiceInput,
): WithContext<ServiceSchema> {
  const offers = (input.tiers ?? []).flatMap(offerOf);
  return {
    "@context": CONTEXT,
    "@type": "Service",
    "@id": `${absoluteUrl(input.path)}#service`,
    name: input.name,
    serviceType: [...input.serviceType],
    description: input.description,
    url: absoluteUrl(input.path),
    image: BRAND_IMAGE,
    provider,
    areaServed: input.areas
      ? input.areas.map((area) => ({
          "@type": area.type ?? "City",
          name: `${area.name}, ${siteConfig.address.state}`,
        }))
      : areaServed,
    ...(input.audience
      ? { audience: { "@type": "BusinessAudience", audienceType: input.audience } }
      : {}),
    ...(offers.length > 0 ? { offers } : {}),
  };
}

export interface ArticleSchemaInput {
  path: string;
  headline: string;
  description: string;
  /** ISO dates, for example "2026-12-15". */
  datePublished: string;
  dateModified: string;
  /** Topics the article covers. Defaults to the Utah business tax topics. */
  about?: readonly string[];
}

/** Article written and published by the firm, as shown on the page. */
export function articleSchema(
  input: ArticleSchemaInput,
): WithContext<Article> {
  return {
    "@context": CONTEXT,
    "@type": "Article",
    "@id": `${absoluteUrl(input.path)}#article`,
    mainEntityOfPage: absoluteUrl(input.path),
    url: absoluteUrl(input.path),
    headline: input.headline,
    description: input.description,
    datePublished: input.datePublished,
    dateModified: input.dateModified,
    inLanguage: "en-US",
    author: { "@type": "Organization", "@id": BUSINESS_ID, name: siteConfig.name },
    publisher: {
      "@type": "Organization",
      "@id": BUSINESS_ID,
      name: siteConfig.name,
      logo: { "@type": "ImageObject", url: BRAND_IMAGE },
    },
    about: [
      ...(input.about ?? ["Utah small business tax", "Bookkeeping", "Pass-through entity tax"]),
    ],
  };
}

export interface WebApplicationSchemaInput {
  path: string;
  name: string;
  description: string;
  /** Short features list, shown to search engines as featureList. */
  features: readonly string[];
}

/** A free browser tool published by the firm, such as a tax calculator. */
export function webApplicationSchema(
  input: WebApplicationSchemaInput,
): WithContext<WebApplication> {
  return {
    "@context": CONTEXT,
    "@type": "WebApplication",
    "@id": `${absoluteUrl(input.path)}#app`,
    name: input.name,
    url: absoluteUrl(input.path),
    description: input.description,
    applicationCategory: "FinanceApplication",
    operatingSystem: "All",
    browserRequirements: "Requires JavaScript for live results. Benchmarks are readable without it.",
    isAccessibleForFree: true,
    inLanguage: "en-US",
    image: BRAND_IMAGE,
    featureList: [...input.features],
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    provider,
    publisher: { "@type": "Organization", "@id": BUSINESS_ID, name: siteConfig.name },
  };
}
