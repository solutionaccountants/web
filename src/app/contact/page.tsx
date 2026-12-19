import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { LeadForm } from "@/components/LeadForm";
import { PageHero } from "@/components/PageHero";
import { Section } from "@/components/Section";
import { ServiceAreaCard } from "@/components/ServiceAreaCard";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const TITLE = "Contact Our Park City Accountants";
const DESCRIPTION =
  "Contact Solution Accountants in Park City, Utah about bookkeeping, tax planning, advisory, or payroll. Send a message or request a free tax and books review.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/contact") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/contact"),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

const linkClass =
  "inline-flex min-h-8 items-center break-all text-accent underline underline-offset-4 hover:text-accent-strong";

function Detail({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="text-sm font-semibold text-muted">{term}</dt>
      <dd className="mt-1 font-medium text-ink">{children}</dd>
    </div>
  );
}

export default function ContactPage() {
  const { address, email } = siteConfig;
  const { phone, hours } = siteConfig;

  return (
    <>
      <PageHero
        trail={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact us"
        title="Contact our Park City CPA and accounting team"
        intro="Ask a question, tell us what you need help with, or start with a free review. A member of our team will follow up with you."
        answerQuestion="How can you reach Solution Accountants?"
        answer={`Send a message with the form on this page, email ${email}, or call ${phone}. Our office is at ${address.streetAddress} in Kimball Junction, ${address.city}, Utah, right off I-80 and SR-224, and we work with clients across Park City, the Snyderville Basin, Deer Valley, Heber City, and the Greater Salt Lake Valley.`}
        cta={{ label: "Send Us a Message", href: "#message" }}
        secondaryCta={{ label: siteConfig.cta.label, href: siteConfig.cta.href }}
      />

      <Section
        id="message"
        heading="Send us a message"
        intro="Tell us a little about your business and what you need. We will take it from there."
      >
        <div className="grid items-start gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <LeadForm context="contact" />
          </div>
          <div className="rounded-2xl border border-t-4 border-line border-t-accent bg-stone p-6">
            <h3 className="text-lg">Contact details</h3>
            <dl className="mt-5 space-y-5">
              <Detail term="Office">
                <address className="not-italic">
                  {address.streetAddress}
                  <br />
                  {address.city}, {address.state} {address.postalCode}
                </address>
                <a
                  href={siteConfig.googleBusinessProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Get Directions on Google Maps
                </a>
              </Detail>
              <Detail term="Phone">
                <a href={siteConfig.phoneHref} className={linkClass}>
                  {phone}
                </a>
              </Detail>
              <Detail term="Email">
                <a href={`mailto:${email}`} className={linkClass}>
                  {email}
                </a>
              </Detail>
              <Detail term="Hours">{hours}</Detail>
              <Detail term="Book a call">
                <a
                  href={siteConfig.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={linkClass}
                >
                  Book a 30-Minute Call
                </a>
              </Detail>
            </dl>
          </div>
        </div>
      </Section>

      <Section
        id="service-area"
        tone="stone"
        heading="Serving Park City from our Kimball Junction office"
        intro="Not sure whether we are the right fit? Our free review is a simple way to find out, with a written summary you keep either way."
        aside={<ServiceAreaCard />}
      >
        <div className="max-w-2xl space-y-4 leading-relaxed text-muted">
          <p>
            Our office is at {address.streetAddress} in Kimball Junction, the
            Park City gateway at the I-80 and SR-224 interchange. The drive is
            about 10 minutes from Old Town and Deer Valley, 25 minutes from
            Heber City, and 30 minutes from downtown Salt Lake City.
          </p>
          <p>
            We meet clients in person across Park City, the Snyderville Basin,
            Deer Valley, Heber City, and the rest of Summit and Wasatch
            counties, and we work remotely with businesses throughout the
            Greater Salt Lake Valley.
          </p>
        </div>
        <Link href={siteConfig.cta.href} className="btn-primary mt-8">
          Get Your Free Tax &amp; Books Review
        </Link>
      </Section>
    </>
  );
}
