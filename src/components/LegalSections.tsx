export interface LegalSection {
  id: string;
  heading: string;
  paragraphs: readonly string[];
  items?: readonly string[];
}

/** Body of a legal page: last updated date, then one h2 per section. */
export function LegalSections({
  updated,
  sections,
}: {
  /** Date the text last changed, as shown to visitors. */
  updated: string;
  sections: readonly LegalSection[];
}) {
  return (
    <div className="container-page py-16 sm:py-20">
      <div className="max-w-3xl">
        <p className="text-sm font-semibold text-muted">Last updated: {updated}</p>
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            aria-labelledby={`${section.id}-heading`}
            className="mt-10 scroll-mt-24"
          >
            <h2 id={`${section.id}-heading`} className="text-2xl">
              {section.heading}
            </h2>
            {section.paragraphs.map((paragraph) => (
              <p key={paragraph} className="mt-4 leading-relaxed text-ink">
                {paragraph}
              </p>
            ))}
            {section.items && (
              <ul className="mt-4 list-disc space-y-2 pl-6 leading-relaxed text-ink marker:text-accent">
                {section.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </div>
  );
}
