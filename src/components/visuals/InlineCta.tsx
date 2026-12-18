import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

interface InlineCtaProps {
  /** One or two sentences that set up the offer. */
  text: string;
  label?: string;
}

/** Mid-page call to action. It sits inside a Section, so it renders no heading. */
export function InlineCta({
  text,
  label = "Book Your Free Tax and Books Review",
}: InlineCtaProps) {
  return (
    <aside
      aria-label="Free Tax and Books Review"
      className="mt-10 flex max-w-3xl flex-col gap-5 rounded-2xl border border-l-4 border-line border-l-accent bg-paper p-6 shadow-sm sm:flex-row sm:items-center sm:justify-between"
    >
      <p className="leading-relaxed text-ink">{text}</p>
      <Link href={siteConfig.cta.href} className="btn-primary shrink-0">
        {label}
      </Link>
    </aside>
  );
}
