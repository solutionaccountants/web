import type {
  AccountingService,
  Article,
  BreadcrumbList,
  FAQPage,
  Service as ServiceSchema,
  WithContext,
} from "schema-dts";
import {
  absoluteUrl,
  siteConfig,
  type PricingTier,
  type Service,
} from "@/lib/site-config";

const CONTEXT = "https://schema.org";
const BUSINESS_ID = `${siteConfig.url}/#business`;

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
    logo: absoluteUrl("/logo.png"),
    image: absoluteUrl("/logo.png"),
    description: siteConfig.description,
    disambiguatingDescription: `${siteConfig.name} is a bookkeeping, tax, and advisory firm at ${address.streetAddress}, ${address.city}, Utah, in the United States.`,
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
    provider: { "@type": "AccountingService", "@id": BUSINESS_ID },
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

export interface LocationSchemaInput {
  /** Site path of the location page. */
  path: string;
  /** Short place name, such as "Heber City". */
  name: string;
  description: string;
  /** Places served from this page. Counties and regions use "AdministrativeArea". */
  areas: readonly { name: string; type?: "City" | "AdministrativeArea" }[];
}

/**
 * A location page's own AccountingService node. It points at the firm's main
 * node as its parent and uses the real Park City office address, because we
 * serve these areas from that office and do not claim one elsewhere.
 */
export function locationSchema(
  input: LocationSchemaInput,
): WithContext<AccountingService> {
  const { address } = siteConfig;

  return {
    "@context": CONTEXT,
    "@type": "AccountingService",
    "@id": `${absoluteUrl(input.path)}#service`,
    name: `${siteConfig.name} in ${input.name}, ${address.state}`,
    url: absoluteUrl(input.path),
    description: input.description,
    email: siteConfig.email,
    telephone: siteConfig.phoneSchema,
    openingHours: siteConfig.openingHours,
    hasMap: siteConfig.googleBusinessProfileUrl,
    parentOrganization: { "@type": "AccountingService", "@id": BUSINESS_ID },
    address: {
      "@type": "PostalAddress",
      streetAddress: address.streetAddress,
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: address.postalCode,
      addressCountry: address.country,
    },
    geo,
    areaServed: input.areas.map((area) => ({
      "@type": area.type ?? "City",
      name: `${area.name}, ${address.state}`,
    })),
  };
}

export interface ArticleSchemaInput {
  path: string;
  headline: string;
  description: string;
  /** ISO dates, for example "2026-12-15". */
  datePublished: string;
  dateModified: string;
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
      logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png") },
    },
    about: ["Utah small business tax", "Bookkeeping", "Pass-through entity tax"],
  };
}
