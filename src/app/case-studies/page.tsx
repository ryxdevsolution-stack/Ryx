import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ryx/navbar";
import { Footer } from "@/components/ryx/sections/footer";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { PROJECTS } from "@/lib/projects";

const PAGE_URL = "https://ryxtech.in/case-studies";
const WHATSAPP_URL = "https://wa.me/919003523067";

export const metadata: Metadata = {
  title: "Case Studies — Real Client Work by RYX Tech",
  description:
    "What we built and what changed: GST billing for a Tirupur textile business, and a lead-generation site with a custom CMS for a Coimbatore marketing agency.",
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: "Case Studies — Real Client Work by RYX Tech",
    description:
      "GST billing for a Tirupur textile business and a custom-CMS site for a Coimbatore marketing agency.",
    url: PAGE_URL,
    siteName: "RYX Tech",
    type: "website",
  },
};

const BREADCRUMB_ITEMS = [
  { name: "Home", url: "https://ryxtech.in" },
  { name: "Case Studies", url: PAGE_URL },
];

interface CaseStudy {
  id: string;
  client: string;
  place: string;
  kind: string;
  result: string;
  problem: string;
  built: readonly string[];
  link?: { label: string; href: string };
}

const srt = PROJECTS.find((p) => p.slug === "srt-digital");

/*
 * Every line here must be a fact we can stand behind. Do not add numbers,
 * quotes or clients without written proof (see outreach/HANDOFF.md).
 */
const CASE_STUDIES: readonly CaseStudy[] = [
  {
    id: "sri-murugan-textiles",
    client: "Sri Murugan Textiles",
    place: "Tirupur, Tamil Nadu",
    kind: "Billing software",
    result: "GST invoicing went from about 2 hours a day to under 15 minutes.",
    problem: "Preparing GST invoices took about two hours of staff time every day.",
    built: ["GST billing software set up for the way the business invoices"],
  },
  ...(srt
    ? [
        {
          id: srt.slug,
          client: srt.name,
          place: "Coimbatore, Tamil Nadu",
          kind: "Agency website and custom CMS",
          result:
            "The agency's team now edits services, portfolio entries and blog posts themselves, with no developer needed.",
          problem:
            "A healthcare-focused marketing agency needed a fast site that brings in consultation leads, and a way for its own team to keep the content up to date.",
          built: [
            "A fast static frontend with GSAP scroll animation",
            "A multi-step consultation form protected by reCAPTCHA",
            "A custom CMS on Supabase for services, portfolio and blog",
            "26 structured-data types (LocalBusiness, FAQPage, HowTo, service schema) for search and AI answers",
          ],
          link: srt.liveUrl ? { label: "See the live site", href: srt.liveUrl } : undefined,
        },
      ]
    : []),
];

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbSchema items={BREADCRUMB_ITEMS} />
      <Navbar />
      <main>
        <section className="bg-[#0a0a0a] text-white pt-32 pb-16 px-4">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
              RYX Tech · Client work
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold mb-6 leading-tight">
              Case studies
            </h1>
            <p className="text-lg text-white/70 max-w-2xl">
              What our clients needed, what we built, and what changed afterwards. Short and
              factual.
            </p>
          </div>
        </section>

        {CASE_STUDIES.map((cs, i) => (
          <section
            key={cs.id}
            id={cs.id}
            className={`${i % 2 === 0 ? "bg-white" : "bg-neutral-50"} py-16 px-4 scroll-mt-24`}
          >
            <article className="max-w-3xl mx-auto">
              <p className="text-xs font-semibold tracking-widest uppercase text-neutral-400 mb-2">
                {cs.kind} · {cs.place}
              </p>
              <h2 className="text-3xl font-bold text-black mb-4">{cs.client}</h2>
              <p className="text-xl font-semibold text-black border-l-4 border-black pl-4 mb-8">
                {cs.result}
              </p>
              <h3 className="font-bold text-black mb-2">The problem</h3>
              <p className="text-neutral-700 leading-relaxed mb-6">{cs.problem}</p>
              <h3 className="font-bold text-black mb-2">What we built</h3>
              <ul className="list-disc pl-5 space-y-2 text-neutral-700 mb-6">
                {cs.built.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              {cs.link && (
                <a
                  href={cs.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block font-semibold text-black underline underline-offset-4"
                >
                  {cs.link.label}
                </a>
              )}
            </article>
          </section>
        ))}

        <section className="bg-[#0a0a0a] text-white py-16 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold mb-4">Have something similar?</h2>
            <p className="text-white/70 mb-6">
              Tell us what takes your team too long, and we&apos;ll tell you honestly whether
              software can fix it.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href={WHATSAPP_URL}
                className="bg-white text-black font-semibold px-6 py-3 rounded-full text-sm hover:bg-neutral-100 transition-colors"
              >
                WhatsApp us
              </a>
              <Link
                href="/contact"
                className="border border-white/20 text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-white/10 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
