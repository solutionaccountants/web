import Link from "next/link";
import { ArrowRightIcon, PinIcon } from "@/components/visuals/icons";

export interface LinkCard {
  href: string;
  /** Descriptive anchor text. It is the card's h3 and its only link. */
  label: string;
  summary: string;
}

interface LinkCardsProps {
  items: readonly LinkCard[];
  /** Visual cue under each card, such as "See this area". Hidden from screen readers. */
  action: string;
  /** Shows a map pin beside each label, for location cards. */
  pin?: boolean;
  columns?: 2 | 3;
}

/**
 * Grid of whole-card links. Each card has one real link (its h3), stretched
 * over the card, so keyboard and screen reader users hear one clear name.
 * Place inside a section that already has an h2.
 */
export function LinkCards({ items, action, pin = false, columns = 3 }: LinkCardsProps) {
  return (
    <ul className={`grid gap-6 ${columns === 3 ? "md:grid-cols-3" : "md:grid-cols-2"}`}>
      {items.map((item) => (
        <li
          key={item.href}
          className="group relative flex flex-col rounded-2xl border border-line bg-paper p-6 transition-shadow focus-within:shadow-lg hover:shadow-lg"
        >
          <h3 className="flex items-center gap-2 text-lg">
            {pin && <PinIcon className="size-5 shrink-0 text-accent" />}
            <Link
              href={item.href}
              className="after:absolute after:inset-0 after:content-[''] focus-visible:outline-offset-8"
            >
              {item.label}
            </Link>
          </h3>
          <p className="mt-3 flex-1 leading-relaxed text-muted">{item.summary}</p>
          <span
            aria-hidden="true"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-accent group-hover:text-accent-strong"
          >
            {action}
            <ArrowRightIcon />
          </span>
        </li>
      ))}
    </ul>
  );
}
