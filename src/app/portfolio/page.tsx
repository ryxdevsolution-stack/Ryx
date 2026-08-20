import type { Metadata } from "next";
import PortfolioClient from "./portfolio-client";
import { getProjects } from "@/lib/github";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { JsonLd, ORG_REF, faqSchema, webPageSchema } from "@/components/seo/json-ld";
import { PROJECTS } from "@/lib/projects";

export const metadata: Metadata = {
  title: "Portfolio — Our Projects & Products",
  description:
    "See what RYX Tech has built: Valoryx (offline GST billing), Acadrix (school management), BigTeam, and custom business websites. Real projects, real results.",
  alternates: { canonical: "https://ryxtech.in/portfolio" },
  openGraph: {
    title: "Portfolio — Our Projects & Products",
    description: "Valoryx (offline GST billing), Acadrix (school management), BigTeam, and custom business websites. Real projects.",
    url: "https://ryxtech.in/portfolio",
    type: "website",
    siteName: "RYX Tech",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RYX Tech Portfolio" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Portfolio — Our Projects & Products",
    description: "Valoryx (offline GST billing), Acadrix (school management), BigTeam, and custom business websites. Real projects.",
    images: ["/og-image.jpg"],
  },
};

// Revalidate page every hour so new repos appear without a full redeploy
export const revalidate = 3600;

/**
 * ItemList of real shipped work. Answer engines asked "what has RYX Tech built?"
 * can read named products with live URLs instead of inferring from prose.
 */
const WORK_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "RYX Tech portfolio",
  description:
    "Software products and client projects built and shipped by RYX Tech.",
  numberOfItems: PROJECTS.length,
  itemListElement: PROJECTS.map((project, index) => ({
    "@type": "ListItem",
    position: index + 1,
    item: {
      "@type": "SoftwareApplication",
      name: project.name,
      applicationCategory: project.category,
      description: project.description,
      ...(project.liveStatus === "live" && { url: project.liveUrl }),
      author: ORG_REF,
      operatingSystem: "Web",
      offers: { "@type": "Offer", priceCurrency: "INR", price: "0" },
    },
  })),
};

const PORTFOLIO_FAQ = [
  {
    question: "What software has RYX Tech actually built?",
    answer:
      "RYX Tech has shipped seven production platforms: Valoryx (offline-first GST billing and inventory for Indian retail), Acadrix (multi-role school management for K-12 institutions), SuiteZai (AI invoice and quotation generator with in-browser OCR), SRT Digital Solutions (healthcare marketing platform with a Supabase-backed custom CMS), Garment OS (multi-tenant production ERP for garment factories), BigTeam (community engagement platform with commission tracking), and JB Web (car rental platform with a Django REST backend). Valoryx, Acadrix, SuiteZai and SRT Digital Solutions are live.",
  },
  {
    question: "Are RYX Tech's portfolio projects real or mockups?",
    answer:
      "They are real. Every screenshot is captured from the running production site, and the source repositories are public on GitHub at github.com/ryxdevsolution-stack. No stock imagery or invented metrics are used. Platforms marked \"Launching soon\" are built and in deployment — request a walkthrough to see them running.",
  },
  {
    question: "What technologies does RYX Tech build with?",
    answer:
      "React, Next.js, TypeScript, Python, FastAPI, Flask, Django REST, PostgreSQL, Supabase, Electron, GSAP, Docker and AI/OCR pipelines. The stack follows the problem rather than a house preference — Valoryx uses Electron with local SQLite because retailers need billing to survive an outage, while SRT Digital Solutions is a static frontend on a Supabase CMS because it needed to load fast and rank.",
  },
  {
    question: "Can I see a demo of RYX Tech's software?",
    answer:
      "Yes. Valoryx, Acadrix and SuiteZai are publicly accessible at valoryx.ryxtech.in, acadrix.ryxtech.in and suitezai.com. For platforms still in deployment, contact RYX Tech at ryxtechie@gmail.com or WhatsApp +91 90035 23067 to arrange a live walkthrough.",
  },
];

export default async function PortfolioPage() {
  const projects = await getProjects();
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home", url: "https://ryxtech.in" },
        { name: "Portfolio", url: "https://ryxtech.in/portfolio" },
      ]} />
      <JsonLd data={WORK_SCHEMA} />
      <JsonLd data={faqSchema(PORTFOLIO_FAQ)} />
      <JsonLd
        data={webPageSchema({
          path: "/portfolio",
          title: "Portfolio — Software Built and Shipped by RYX Tech",
          description:
            "Seven production platforms built by RYX Tech: Valoryx GST billing, Acadrix school management, SuiteZai AI invoicing, SRT Digital Solutions, Garment OS ERP, BigTeam and JB Web.",
          about: "RYX Tech portfolio",
          aboutDescription:
            "Software products and client projects designed, built and deployed by RYX Tech, a custom software development company in Coimbatore, India.",
        })}
      />
      <PortfolioClient projects={projects} />
    </>
  );
}
