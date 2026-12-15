import { JsonLd } from "@/components/JsonLd";
import { faqSchema, type Faq } from "@/lib/schema";
import { ChevronDownIcon } from "./icons";

/**
 * Native <details> accordion, so it needs no client JavaScript. The JSON-LD is
 * built from the same array that renders the visible questions and answers.
 * The page supplies the surrounding h2; each question is an h3.
 */
export function FaqSection({ faqs }: { faqs: readonly Faq[] }) {
  return (
    <>
      <div className="divide-y divide-line overflow-hidden rounded-2xl border border-line bg-paper">
        {faqs.map((faq) => (
          <details key={faq.question} className="group">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-stone sm:px-6 [&::-webkit-details-marker]:hidden">
              <h3 className="text-base font-semibold sm:text-lg">
                {faq.question}
              </h3>
              <ChevronDownIcon className="size-5 shrink-0 text-muted transition-transform group-open:rotate-180" />
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-muted sm:px-6">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
      <JsonLd data={faqSchema(faqs)} />
    </>
  );
}
