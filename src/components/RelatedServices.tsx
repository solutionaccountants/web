import Link from "next/link";
import { Section } from "@/components/Section";
import { ArrowRightIcon } from "@/components/visuals/icons";
import { siteConfig } from "@/lib/site-config";

interface RelatedServicesProps {
  /** Slug of the page being viewed. It is left out of the list. */
  currentSlug: string;
  /** One sentence per other service, keyed by slug: how it connects here. */
  reasons: Readonly<Record<string, string>>;
}

/** Cross-links from a service page to the other three, with the reason why. */
export function RelatedServices({ currentSlug, reasons }: RelatedServicesProps) {
  const others = siteConfig.services.filter(
    (service) => service.slug !== currentSlug,
  );

  return (
    <Section
      id="related-services"
      tone="stone"
      heading="How this connects to our other services"
      intro="Our four services share one set of numbers. Each one is stronger when the others are in place."
    >
      <ul className="grid gap-6 md:grid-cols-3">
        {others.map((service) => (
          <li
            key={service.slug}
            className="group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg"
          >
            <h3 className="text-lg">
              <Link
                href={service.href}
                className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
              >
                {service.name}
              </Link>
            </h3>
            <p className="mt-3 flex-1 leading-relaxed text-muted">
              {reasons[service.slug] ?? service.summary}
            </p>
            <span
              aria-hidden="true"
              className="mt-5 inline-flex items-center gap-2 font-semibold text-accent group-hover:text-accent-strong"
            >
              Learn more
              <ArrowRightIcon />
            </span>
          </li>
        ))}
      </ul>
    </Section>
  );
}
