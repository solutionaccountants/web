import Link from "next/link";
import { FeatureGrid, type Feature } from "@/components/FeatureGrid";
import { ItemList } from "@/components/ItemList";
import { JsonLd } from "@/components/JsonLd";
import { RelatedServices } from "@/components/RelatedServices";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { FaqSection } from "@/components/visuals/FaqSection";
import { ArrowRightIcon, PinIcon } from "@/components/visuals/icons";
import {
  locationSchema,
  type Faq,
  type LocationSchemaInput,
} from "@/lib/schema";
import { siteConfig } from "@/lib/site-config";

interface LocationBodyProps {
  /** Slug of this page in siteConfig.locations. It is left out of the nearby links. */
  slug: string;
  schema: LocationSchemaInput;

  areasHeading: string;
  areasIntro: string;
  /** One card per neighborhood or town, each with its own local note. */
  areas: readonly Feature[];

  industriesHeading: string;
  industriesIntro: string;
  industries: readonly Feature[];

  localHeading: string;
  localIntro: string;
  localNotes: readonly Feature[];
  /** Short checklist shown beside the local notes. */
  signalsTitle: string;
  signals: readonly string[];

  /** One sentence per related service slug: why it matters in this area. */
  serviceReasons: Readonly<Record<string, string>>;

  faqHeading: string;
  faqIntro: string;
  faqs: readonly Faq[];

  ctaTitle: string;
  ctaDescription: string;
}

/**
 * Everything on a location page below the hero. The page file renders the
 * hero itself, so each location keeps its own h1, metadata, and copy. This
 * component only supplies the layout, schema, and internal links.
 */
export function LocationBody({
  slug,
  schema,
  areasHeading,
  areasIntro,
  areas,
  industriesHeading,
  industriesIntro,
  industries,
  localHeading,
  localIntro,
  localNotes,
  signalsTitle,
  signals,
  serviceReasons,
  faqHeading,
  faqIntro,
  faqs,
  ctaTitle,
  ctaDescription,
}: LocationBodyProps) {
  const nearby = siteConfig.locations.filter((place) => place.slug !== slug);
  const [guide] = siteConfig.resources;

  return (
    <>
      <Section
        id="neighborhoods"
        heading={areasHeading}
        intro={areasIntro}
      >
        <FeatureGrid items={areas} />
      </Section>

      <Section
        id="local-industries"
        tone="stone"
        heading={industriesHeading}
        intro={industriesIntro}
      >
        <FeatureGrid items={industries} columns={2} />
      </Section>

      <Section
        id="local-tax-and-operations"
        heading={localHeading}
        intro={localIntro}
        aside={
          <div className="rounded-2xl border border-t-4 border-line border-t-accent bg-paper p-6 shadow-sm sm:p-8">
            <h3 className="mb-5 text-xl">{signalsTitle}</h3>
            <ItemList items={signals} variant="dot" />
            <Link href={siteConfig.cta.href} className="btn-primary mt-8 w-full">
              Get Your Free Tax and Books Review
            </Link>
          </div>
        }
      >
        <div className="space-y-8">
          {localNotes.map((note) => (
            <div key={note.title}>
              <h3 className="text-xl">{note.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">{note.body}</p>
            </div>
          ))}
        </div>
      </Section>

      <RelatedServices currentSlug="" reasons={serviceReasons} />

      <Section
        id="nearby"
        heading="Other areas we serve"
        intro="Every location below is served by the same Park City team, with its own local focus."
      >
        <ul className="grid gap-6 md:grid-cols-3">
          {nearby.map((place) => (
            <li
              key={place.slug}
              className="group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg"
            >
              <h3 className="flex items-center gap-2 text-lg">
                <PinIcon className="size-5 shrink-0 text-accent" />
                <Link
                  href={place.href}
                  className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
                >
                  {place.label}
                </Link>
              </h3>
              <p className="mt-3 flex-1 leading-relaxed text-muted">
                {place.summary}
              </p>
              <span
                aria-hidden="true"
                className="mt-5 inline-flex items-center gap-2 font-semibold text-accent group-hover:text-accent-strong"
              >
                See this area
                <ArrowRightIcon />
              </span>
            </li>
          ))}
          <li className="group relative flex flex-col rounded-2xl border border-line bg-stone p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg">
            <h3 className="text-lg">
              <Link
                href={guide.href}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
              >
                {guide.label}
              </Link>
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-muted">
              {guide.summary}
            </p>
            <span
              aria-hidden="true"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-accent group-hover:text-accent-strong"
            >
              Read the guide
              <ArrowRightIcon />
            </span>
          </li>
        </ul>
      </Section>

      <Section
        id="faq"
        tone="stone"
        heading={faqHeading}
        intro={faqIntro}
      >
        <div className="max-w-3xl">
          <FaqSection faqs={faqs} />
        </div>
      </Section>

      <CtaBanner title={ctaTitle} description={ctaDescription} />
      <JsonLd data={locationSchema(schema)} />
    </>
  );
}
