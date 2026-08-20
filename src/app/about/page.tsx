import type { Metadata } from "next";
import AboutClient from "./about-client";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { JsonLd, ORG_REF, faqSchema, webPageSchema } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "About RYX Tech — Custom Software Team in Coimbatore",
  description:
    "A three-person custom software studio founded in Coimbatore in 2025. Meet the founders and the products we have shipped — Valoryx and Acadrix.",
  keywords: [
    "ryx tech",
    "ryx tech coimbatore",
    "about ryx tech",
    "custom software development team india",
    "software development studio coimbatore",
    "software company founders coimbatore",
  ],
  alternates: { canonical: "https://ryxtech.in/about" },
  openGraph: {
    title: "About Us — Software Team in Coimbatore",
    description: "Meet the 3-person founding team behind RYX Tech. Building production-grade custom software from Coimbatore since 2025.",
    url: "https://ryxtech.in/about",
    type: "website",
    siteName: "RYX Tech",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RYX Tech Team" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Us — Software Team in Coimbatore",
    description: "Meet the 3-person founding team behind RYX Tech. Building production-grade custom software from Coimbatore since 2025.",
    images: ["/og-image.jpg"],
  },
};

/** AboutPage + the founders as named people — strong entity signals for a small studio. */
const ABOUT_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": "https://ryxtech.in/about/#webpage",
  url: "https://ryxtech.in/about",
  name: "About RYX Tech",
  isPartOf: { "@id": "https://ryxtech.in/#website" },
  inLanguage: "en-IN",
  mainEntity: {
    ...ORG_REF,
    "@type": "Organization",
    name: SITE_CONFIG.company.name,
    foundingDate: SITE_CONFIG.company.founded,
    numberOfEmployees: { "@type": "QuantitativeValue", value: SITE_CONFIG.team.length },
    employee: SITE_CONFIG.team.map((member) => ({
      "@type": "Person",
      name: member.name,
      jobTitle: member.role,
      description: member.bio,
      worksFor: ORG_REF,
    })),
  },
};

const ABOUT_FAQ = [
  {
    question: "Who is RYX Tech?",
    answer:
      "RYX Tech is a custom software development company founded in 2025 in Coimbatore, Tamil Nadu, India. It is run by three people: Sowmiya (Founder and CEO), Ramesh (Co-Founder and Lead Developer), and Logesh (Co-Founder and Lead Developer). The company builds bespoke ERP, billing, web and automation software for Indian businesses.",
  },
  {
    question: "How big is RYX Tech?",
    answer:
      "Three people. That is deliberate — clients talk directly to the developers writing their code rather than through an account manager, and there is no agency overhead priced into the quote.",
  },
  {
    question: "Where is RYX Tech located?",
    answer:
      "Coimbatore, Tamil Nadu, India. Work is delivered remotely to clients across India and internationally. Contact: ryxtechie@gmail.com or WhatsApp +91 90035 23067.",
  },
  {
    question: "What has RYX Tech built?",
    answer:
      "Valoryx, an offline-first GST billing and inventory platform for Indian retailers; Acadrix, a multi-role school management system for K-12 institutions; SuiteZai, an AI invoice and quotation generator; Garment OS, a multi-tenant production ERP for garment factories; BigTeam, a community engagement platform; plus client platforms including SRT Digital Solutions and JB Web.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={ABOUT_SCHEMA} />
      <JsonLd data={faqSchema(ABOUT_FAQ)} />
      <JsonLd
        data={webPageSchema({
          path: "/about",
          title: "About RYX Tech — Custom Software Team in Coimbatore, India",
          description:
            "A three-person custom software development studio founded in Coimbatore in 2025.",
          about: "RYX Tech",
          aboutDescription:
            "Custom software development company based in Coimbatore, Tamil Nadu, India.",
        })}
      />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://ryxtech.in" },
        { name: "About", url: "https://ryxtech.in/about" },
      ]} />
      <AboutClient />
    </>
  );
}
