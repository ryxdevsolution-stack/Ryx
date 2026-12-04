import type { Metadata } from "next";
import ContactClient from "./contact-client";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { JsonLd, contactPageSchema, faqSchema } from "@/components/seo/json-ld";
import { SITE_CONFIG } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Contact RYX Tech — Custom Software Enquiries",
  description:
    `Talk to RYX Tech about a custom software project. WhatsApp +91 90035 23067 or email ${SITE_CONFIG.company.email}. We reply within 24 hours.`,
  keywords: [
    "contact ryx tech",
    "custom software development enquiry india",
    "hire software developers coimbatore",
    "software development quote india",
    "software company contact coimbatore",
  ],
  alternates: { canonical: "https://ryxtech.in/contact" },
  openGraph: {
    title: "Contact Us — Start Your Project | RYX Tech",
    description: "Get in touch with RYX Tech. WhatsApp, email, or contact form. Based in Coimbatore. We reply within 24 hours.",
    url: "https://ryxtech.in/contact",
    type: "website",
    siteName: "RYX Tech",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "Contact RYX Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us — Start Your Project | RYX Tech",
    description: "Get in touch with RYX Tech. WhatsApp, email, or contact form. Based in Coimbatore. We reply within 24 hours.",
    images: ["/og-image.jpg"],
  },
};

const CONTACT_FAQ = [
  {
    question: "How do I contact RYX Tech?",
    answer:
      `WhatsApp +91 90035 23067 or email ${SITE_CONFIG.company.email}. There is also a contact form on this page. Enquiries are answered within 24 hours, and you speak to a developer rather than a sales team.`,
  },
  {
    question: "How quickly does RYX Tech respond?",
    answer:
      "Within 24 hours on working days. WhatsApp is usually fastest.",
  },
  {
    question: "Does RYX Tech work with clients outside Coimbatore?",
    answer:
      "Yes. RYX Tech is based in Coimbatore, Tamil Nadu, and delivers remotely to clients across India and internationally. Discovery calls happen over video, and project communication runs on WhatsApp and email.",
  },
  {
    question: "What information should I include in my first message?",
    answer:
      "What the software needs to do, roughly how many people will use it, whether it replaces an existing system or spreadsheet, and any deadline you are working to. That is enough for a first scope and a price range.",
  },
];

export default function ContactPage() {
  return (
    <>
      <JsonLd data={contactPageSchema("/contact")} />
      <JsonLd data={faqSchema(CONTACT_FAQ)} />
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://ryxtech.in" },
        { name: "Contact", url: "https://ryxtech.in/contact" },
      ]} />
      <ContactClient />
    </>
  );
}
