import type { Metadata } from "next";
import { LegalSections, type LegalSection } from "@/components/LegalSections";
import { PageHero } from "@/components/PageHero";
import { absoluteUrl, siteConfig } from "@/lib/site-config";

const TITLE = "Privacy Policy";
const DESCRIPTION =
  "How Solution Accountants LLC in Park City, Utah collects, uses, and protects the information you share through our website, in plain English.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: absoluteUrl("/privacy-policy") },
  openGraph: {
    type: "website",
    url: absoluteUrl("/privacy-policy"),
    siteName: siteConfig.name,
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
  },
};

// Keep this in step with what the site does. Adding analytics, ads, or a new
// form field means updating "What we collect" and "Cookies and tracking".
const SECTIONS: readonly LegalSection[] = [
  {
    id: "scope",
    heading: "What this policy covers",
    paragraphs: [
      `This policy explains how ${siteConfig.name} ("we," "us," or "our"), an accounting firm in Park City, Utah, handles information collected through ${siteConfig.url}.`,
      "If you become a client, the tax and financial records you give us are also covered by your engagement agreement and by the federal and state confidentiality rules that apply to accounting and tax preparation work.",
    ],
  },
  {
    id: "collect",
    heading: "What we collect",
    paragraphs: ["We collect only what we need to respond to you and run this website:"],
    items: [
      "Details you enter in a form: your name, email address, phone number, business name, message, and how you heard about us, including any details you add. Only fields marked required must be filled in.",
      "Details you give our scheduling provider if you book a meeting online.",
      "Basic technical records created by our hosting provider, such as IP address, browser type, and the time of a request, used for security and reliability.",
    ],
  },
  {
    id: "sensitive",
    heading: "What not to send through this website",
    paragraphs: [
      "Please do not send Social Security numbers, bank account details, passwords, or tax documents through our website forms or regular email. Once we are in touch, we will agree on a secure way to share documents.",
    ],
  },
  {
    id: "use",
    heading: "How we use your information",
    paragraphs: ["We use the information you send us to:"],
    items: [
      "Answer your question or schedule and complete a review",
      "Provide services you ask us for",
      "Protect this website from spam and misuse",
      "Meet our legal and professional obligations",
    ],
  },
  {
    id: "share",
    heading: "When we share information",
    paragraphs: [
      "We do not sell or rent your personal information. We share it only with service providers that help us operate, such as website hosting, email delivery, and scheduling, and only so they can do that work for us. We may also disclose information when the law requires it, or when you ask us to.",
    ],
  },
  {
    id: "cookies",
    heading: "Cookies and tracking",
    paragraphs: [
      "This website does not use advertising or analytics cookies. Websites we link to, including an online scheduling page, have their own privacy practices, so please review their policies.",
    ],
  },
  {
    id: "security",
    heading: "How we protect and keep information",
    paragraphs: [
      "We use reasonable administrative and technical safeguards, including encrypted connections to this website. No system is completely secure, so we cannot guarantee absolute security.",
      "We keep website inquiries for as long as we need them to respond to you and maintain our business records, or as long as the law requires.",
    ],
  },
  {
    id: "choices",
    heading: "Your choices",
    paragraphs: [
      "You can ask us what personal information we hold from your website inquiry, ask us to correct it, or ask us to delete it. We will honor your request unless we are required to keep the information. We may need to confirm your identity first.",
    ],
  },
  {
    id: "children",
    heading: "Children",
    paragraphs: [
      "This website is meant for adults and businesses. We do not knowingly collect personal information online from children under 13.",
    ],
  },
  {
    id: "changes",
    heading: "Changes and contact",
    paragraphs: [
      "If we change this policy, we will post the new version here and update the date at the top.",
      `Questions about privacy? Email us at ${siteConfig.email}.`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        trail={[{ name: TITLE, path: "/privacy-policy" }]}
        title="Privacy Policy"
        intro="What we collect through this website, why we collect it, and the choices you have."
        answerQuestion="What happens to the information you send?"
        answer="We use the details you send through this website to respond to you and provide the services you ask for. We do not sell or rent your personal information. You can ask us to correct or delete it at any time."
        cta={{ label: "Contact Us", href: "/contact" }}
      />
      <LegalSections updated="December 18, 2026" sections={SECTIONS} />
    </>
  );
}
