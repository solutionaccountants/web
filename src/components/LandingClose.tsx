import { JsonLd } from "@/components/JsonLd";
import { LinkCards, type LinkCard } from "@/components/LinkCards";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { pageServiceSchema, type Faq, type PageServiceInput } from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

interface LinkGroup {
  heading: string;
  intro: string;
}

interface LandingCloseProps {
  /** "location" pages link to industries first; "industry" pages to locations first. */
  kind: "location" | "industry";
  /** Path of the page being viewed. It is never linked to itself. */
  currentHref: string;
  schema: PageServiceInput;
  /** One sentence per related service slug: why it matters on this page. */
  serviceReasons: Readonly<Record<string, string>>;
  primaryLinks: LinkGroup;
  secondaryLinks: LinkGroup;
  faqHeading: string;
  faqIntro: string;
  /** Exactly the questions shown on the page. They also feed the FAQPage JSON-LD. */
  faqs: readonly Faq[];
  ctaTitle: string;
  ctaDescription: string;
}

/**
 * The shared lower half of every location and industry landing page: related
 * services, cross-links to the other landing pages and the Utah tax guide,
 * the FAQ, the closing call to action, and the page's Service JSON-LD. Each
 * page renders its own hero and body copy above this, so no two pages share
 * their main content.
 */
export function LandingClose({
  kind,
  currentHref,
  schema,
  serviceReasons,
  primaryLinks,
  secondaryLinks,
  faqHeading,
  faqIntro,
  faqs,
  ctaTitle,
  ctaDescription,
}: LandingCloseProps) {
  const notCurrent = (item: LinkCard) => item.href !== currentHref;
  const locations = siteConfig.locations.filter(notCurrent);
  const industries = siteConfig.industries.filter(notCurrent);
  const guides: LinkCard[] = [...siteConfig.resources];

  const primary = kind === "location" ? industries : locations;
  const secondary = [...(kind === "location" ? locations : industries), ...guides];

  return (
    <>
      <RelatedServices currentSlug="" reasons={serviceReasons} />

      <Section id="primary-links" heading={primaryLinks.heading} intro={primaryLinks.intro}>
        <LinkCards
          items={primary}
          action={kind === "location" ? "See this industry" : "See this area"}
          pin={kind === "industry"}
        />
      </Section>

      <Section
        id="secondary-links"
        tone="stone"
        heading={secondaryLinks.heading}
        intro={secondaryLinks.intro}
      >
        <LinkCards
          items={secondary}
          action="Read more"
          columns={secondary.length === 4 ? 2 : 3}
        />
      </Section>

      <Section id="faq" heading={faqHeading} intro={faqIntro}>
        <div className="max-w-3xl">
          <FaqSection faqs={faqs} />
        </div>
      </Section>

      <CtaBanner title={ctaTitle} description={ctaDescription} />
      <JsonLd data={pageServiceSchema(schema)} />
    </>
  );
}
