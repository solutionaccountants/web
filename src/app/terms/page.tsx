import type { Metadata } from "next";
import { LegalSections, type LegalSection } from "@/components/LegalSections";
import { PageHero } from "@/components/PageHero";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const TITLE = "Terms of Service";
const DESCRIPTION =
  "Terms for using the Solution Accountants LLC website. Content here is general information and is not accounting, tax, or legal advice for your situation.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/terms") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/terms"),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

const SECTIONS: readonly LegalSection[] = [
  {
    id: "agreement",
    heading: "Agreement to these terms",
    paragraphs: [
      `These terms apply to your use of ${siteConfig.url}, operated by ${siteConfig.name} ("we," "us," or "our") in Park City, Utah. By using this website, you agree to them. If you do not agree, please do not use the website.`,
    ],
  },
  {
    id: "information-only",
    heading: "Information only, not professional advice",
    paragraphs: [
      "The content on this website is general information. It is not accounting, tax, legal, or investment advice, and it does not take your specific situation into account.",
      "Tax laws change, and how they apply depends on your facts. Please do not act, or decide not to act, based only on what you read here. Speak with a qualified professional first.",
      "Sample reports, scorecards, and calendars on this website are illustrations. They do not show real client results and do not promise any outcome.",
    ],
  },
  {
    id: "no-client-relationship",
    heading: "No client relationship from using this website",
    paragraphs: [
      "Visiting this website, submitting a form, booking a meeting, or receiving a free review does not make you a client. A client relationship begins only when you and our firm both sign a written engagement agreement. That agreement, not these terms, governs the services we provide.",
      "Please do not rely on a website message to meet a tax or legal deadline.",
    ],
  },
  {
    id: "free-review",
    heading: "Free Tax and Books Review",
    paragraphs: [
      "The free review is a limited, high-level look at the information you choose to share. It is not an audit, a tax return, or a formal opinion, and it may not find every error or opportunity. It carries no cost and no obligation. We may decline or reschedule a request.",
    ],
  },
  {
    id: "acceptable-use",
    heading: "Acceptable use",
    paragraphs: ["When you use this website, you agree not to:"],
    items: [
      "Break any law or infringe anyone's rights",
      "Send false, harmful, or automated submissions",
      "Attempt to gain unauthorized access to the website or disrupt it",
    ],
  },
  {
    id: "ownership",
    heading: "Ownership of content",
    paragraphs: [
      "The text, design, and graphics on this website belong to us or to those who license them to us. You may view and share pages for your own use. Please ask before republishing our content. QuickBooks, Xero, and other product names belong to their respective owners, and mentioning them does not imply endorsement.",
    ],
  },
  {
    id: "links",
    heading: "Links to other websites",
    paragraphs: [
      "We may link to websites we do not control, such as a scheduling page. We are not responsible for their content or practices.",
    ],
  },
  {
    id: "liability",
    heading: "Disclaimers and limits on liability",
    paragraphs: [
      "This website is provided as is and as available. We work to keep it accurate and current, but we make no warranties, express or implied, about its content or availability.",
      "To the fullest extent allowed by law, we are not liable for indirect, incidental, or consequential losses that result from using this website or relying on its content. Nothing in these terms limits liability that cannot be limited by law.",
    ],
  },
  {
    id: "law",
    heading: "Governing law",
    paragraphs: [
      "Utah law governs these terms, without regard to conflict of law rules. Any dispute about this website will be handled in the state or federal courts that serve Summit County, Utah.",
    ],
  },
  {
    id: "changes",
    heading: "Changes and contact",
    paragraphs: [
      "We may update these terms from time to time. The date at the top shows the latest version, and continued use of the website means you accept it.",
      `Questions about these terms? Email us at ${siteConfig.email}.`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        trail={[{ name: TITLE, path: "/terms" }]}
        title="Terms of Service"
        intro="The ground rules for using this website, in plain English."
        answerQuestion="Is the content on this website professional advice?"
        answer="No. Everything on this website is general information, not accounting, tax, or legal advice for your situation. You become a client of our firm only when we both sign a written engagement agreement."
        cta={{ label: "Contact Us", href: "/contact" }}
      />
      <LegalSections updated="December 15, 2026" sections={SECTIONS} />
    </>
  );
}
