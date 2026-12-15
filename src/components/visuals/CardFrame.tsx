import type { ReactNode } from "react";

interface CardFrameProps {
  title: string;
  subtitle: string;
  /** Short pill in the header, such as "Sample cadence". */
  badge: string;
  caption: string;
  children: ReactNode;
}

/**
 * Shared shell for the illustrative service cards: dark header, body, and a
 * caption that says the content is an example. The title is a paragraph, not
 * a heading, so cards never disturb the page's h1, h2, h3 outline.
 */
export function CardFrame({
  title,
  subtitle,
  badge,
  caption,
  children,
}: CardFrameProps) {
  return (
    <figure className="m-0 overflow-hidden rounded-2xl border border-line bg-paper shadow-xl shadow-ink/10">
      <div
        data-surface="dark"
        className="flex items-start justify-between gap-4 bg-accent-strong px-5 py-4 text-on-dark"
      >
        <div>
          <p className="font-heading text-lg font-bold">{title}</p>
          <p className="mt-0.5 text-sm text-on-dark-muted">{subtitle}</p>
        </div>
        <span className="shrink-0 rounded-full border border-on-dark-muted px-2.5 py-1 text-xs font-semibold text-on-dark">
          {badge}
        </span>
      </div>
      {children}
      <figcaption className="border-t border-line bg-stone px-5 py-3 text-xs leading-relaxed text-muted">
        {caption}
      </figcaption>
    </figure>
  );
}
