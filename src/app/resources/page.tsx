import type { Metadata } from "next";
import { LinkCards } from "@/components/LinkCards";
import { PageHero } from "@/components/PageHero";
import { Prose, TextLink } from "@/components/Prose";
import { Section } from "@/components/Section";
import { CtaBanner } from "@/components/visuals/CtaBanner";
import { absoluteUrl, siteConfig, UTAH_INCOME_TAX } from "@/lib/site-config";

const TITLE = "Utah Small Business Tax Guides & Resources";
const DESCRIPTION = `Free guides from our Park City accounting team: Utah's ${UTAH_INCOME_TAX.rate} flat income tax, the PTET election and its December 31 deadline, the SALT cap phase-out, and bookkeeping basics.`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/resources") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/resources"),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

export default function ResourcesPage() {
  return (
    <>
      <PageHero
        trail={[{ name: "Resources", path: "/resources" }]}
        eyebrow="Guides"
        title={TITLE}
        intro="Plain answers on Utah business tax and bookkeeping for owners in Park City, Summit County, Wasatch County, Heber City, and the Salt Lake Valley."
        answerQuestion="What will I find here?"
        answer={`Long-form guides with the ${UTAH_INCOME_TAX.year} figures Utah owners ask us about most: the flat income tax rate, the pass-through entity tax election, the federal SALT cap, and keeping QuickBooks or Xero ready for tax season.`}
      />

      <Section
        id="guides"
        heading="Utah tax and bookkeeping guides"
        intro={`Each guide is written and reviewed by our Park City team and updated when Utah or federal rules change. Figures apply to tax year ${UTAH_INCOME_TAX.year}.`}
      >
        <LinkCards items={siteConfig.resources} columns={2} />
      </Section>

      <Section
        id="tools"
        tone="stone"
        heading="Free Utah tax calculators"
        intro={`Interactive estimates built on the same ${UTAH_INCOME_TAX.year} figures as our guides. The benchmark tables on each tool page are readable without running the calculator.`}
      >
        <LinkCards items={siteConfig.tools} columns={2} />
      </Section>

      <Section id="about-these-guides" heading="How to use these guides">
        <Prose>
          <p>
            These guides are general information, not tax, legal, or
            accounting advice. They explain how the rules work so you can ask
            better questions. Your own result depends on your income, entity,
            and timing. For a quick estimate of the PTET election, try the{" "}
            <TextLink href="/tools/utah-ptet-calculator">
              Utah PTET and SALT cap savings calculator
            </TextLink>
            . For a review of your own numbers, see our{" "}
            <TextLink href="/services/tax-planning-preparation">
              Utah tax planning and preparation service
            </TextLink>
            .
          </p>
        </Prose>
      </Section>

      <CtaBanner
        title="Want these numbers applied to your business?"
        description="Our Park City team reviews your prior-year return and your books, then shows you where the savings and risks are. The review is free, and you keep the written summary."
        href={siteConfig.cta.href}
      />
    </>
  );
}
