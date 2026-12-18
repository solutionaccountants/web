import Link from "next/link";
import type { ReactNode } from "react";

/**
 * Long-form body copy inside a Section. Sub-topics use h3 headings, and each
 * block is written to make sense when quoted on its own.
 */
export function Prose({ children }: { children: ReactNode }) {
  return (
    <div className="max-w-3xl space-y-5 text-lg leading-relaxed text-muted [&_h3]:mt-10 [&_h3]:text-2xl [&_h3]:text-ink [&_strong]:text-ink">
      {children}
    </div>
  );
}

/** Inline link inside body copy, with descriptive anchor text. */
export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="font-semibold text-accent underline underline-offset-4 hover:text-accent-strong"
    >
      {children}
    </Link>
  );
}
