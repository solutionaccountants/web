import type { ReactNode } from "react";

interface SectionProps {
  /** Used for the section anchor and the heading id: #id and id-heading. */
  id: string;
  /** The section's h2. */
  heading: string;
  intro?: string;
  tone?: "paper" | "stone";
  /** When set, the section becomes two columns with this on the right. */
  aside?: ReactNode;
  children?: ReactNode;
}

/** Standard page section with an h2, optional intro, and optional side visual. */
export function Section({
  id,
  heading,
  intro,
  tone = "paper",
  aside,
  children,
}: SectionProps) {
  const header = (
    <div className="max-w-2xl">
      <h2 id={`${id}-heading`} className="text-3xl sm:text-4xl">
        {heading}
      </h2>
      {intro && <p className="mt-4 text-lg text-muted">{intro}</p>}
    </div>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-24 ${tone === "stone" ? "bg-stone" : "bg-paper"}`}
    >
      <div className="container-page py-16 sm:py-20">
        {aside ? (
          <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
            <div>
              {header}
              {children && <div className="mt-8">{children}</div>}
            </div>
            <div>{aside}</div>
          </div>
        ) : (
          <>
            {header}
            {children && <div className="mt-10">{children}</div>}
          </>
        )}
      </div>
    </section>
  );
}
