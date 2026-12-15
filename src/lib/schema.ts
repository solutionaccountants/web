import type {
  AccountingService,
  BreadcrumbList,
  FAQPage,
  Service as ServiceSchema,
  WithContext,
} from "schema-dts";
import {
  absoluteUrl,
  filled,
  siteConfig,
  type Service,
} from "@/lib/site-config";

const CONTEXT = "https://schema.org";
const BUSINESS_ID = `${siteConfig.url}/#business`;

const areaServed = siteConfig.serviceAreas.map((name) => ({
  "@type": "Place" as const,
  name: `${name}, ${siteConfig.address.state}`,
}));

/**
 * The firm itself. AccountingService is a schema.org subtype of LocalBusiness,
 * so this one node covers both. Unfilled placeholders are left out.
 */
export function accountingServiceSchema(): WithContext<AccountingService> {
  const { address } = siteConfig;

  return {
    "@context": CONTEXT,
    "@type": "AccountingService",
    "@id": BUSINESS_ID,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: absoluteUrl("/logo.png"),
    description: siteConfig.description,
    email: siteConfig.email,
    telephone: filled(siteConfig.phone),
    openingHours: siteConfig.openingHours,
    hasMap: siteConfig.googleProfileUrl,
    sameAs: [siteConfig.googleProfileUrl],
    address: {
      "@type": "PostalAddress",
      streetAddress: filled(address.streetAddress),
      addressLocality: address.city,
      addressRegion: address.state,
      postalCode: filled(address.postalCode),
      addressCountry: address.country,
    },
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
}

export function serviceSchema(service: Service): WithContext<ServiceSchema> {
  return {
    "@context": CONTEXT,
    "@type": "Service",
    name: service.name,
    serviceType: service.name,
    description: service.summary,
    url: absoluteUrl(service.href),
    provider: { "@type": "AccountingService", "@id": BUSINESS_ID },
    areaServed,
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
