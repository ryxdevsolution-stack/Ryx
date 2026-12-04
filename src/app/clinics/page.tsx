import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ryx/navbar";
import { Footer } from "@/components/ryx/sections/footer";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { SITE_CONFIG } from "@/lib/site-config";
import { BookingDemo } from "./booking-demo";

const PAGE_URL = `${SITE_CONFIG.company.siteUrl}/clinics`;
const DEFAULT_CLINIC_NAME = "Your Clinic";
const MAX_CLINIC_NAME_LENGTH = 60;

/** Clinic packages. Prices live only here so the page, schema and FAQ stay in sync. */
const PLANS = [
  {
    name: "Clinic Starter",
    price: "Rs.20,000",
    note: "One-time",
    features: [
      "One-page mobile clinic website",
      "WhatsApp booking button with pre-filled details",
      "Treatments, timings and Google Maps",
      "Click-to-call for patients",
      "1-week delivery",
    ],
  },
  {
    name: "Clinic Website",
    price: "Rs.40,000",
    note: "One-time, most clinics pick this",
    highlight: true,
    features: [
      "Everything in Starter",
      "5 to 8 pages: doctors, treatments, FAQs",
      "Booking form for every treatment",
      "On-page SEO for your area in Coimbatore",
      "Google Business Profile setup",
      "30-day support",
    ],
  },
  {
    name: "Automation",
    price: "Rs.2,000",
    note: "Per month, add to any plan",
    features: [
      "Automatic booking confirmation on WhatsApp",
      "Reminder the day before each appointment",
      "Follow-up message after treatment",
      "Monthly booking report",
      "WhatsApp message charges billed at cost",
    ],
  },
] as const;

const PROBLEMS = [
  {
    title: "Patients message after hours",
    description:
      "Many patients look for a clinic in the evening, when your front desk is closed. If nobody replies, they book wherever answers first.",
  },
  {
    title: "Phone-only booking loses people",
    description:
      "Busy lines and missed calls mean missed appointments. A WhatsApp booking lets patients book in 30 seconds, any time.",
  },
  {
    title: "No-shows cost you chair time",
    description:
      "A simple reminder the day before helps patients remember, so fewer slots sit empty.",
  },
];

/* Safe: JSON-LD is hardcoded structured data, no user input */
const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Do patients need to install anything to book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "No. Patients tap the booking button on your website and WhatsApp opens with their details already filled in. They just press send.",
      },
    },
    {
      "@type": "Question",
      name: "Will the bookings come to my existing WhatsApp number?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. The booking button goes to your clinic's own WhatsApp number. For automatic confirmations and reminders, we set up the WhatsApp Business Platform on your number.",
      },
    },
    {
      "@type": "Question",
      name: "What does the monthly Automation plan cost?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Rs.2,000 per month, plus WhatsApp's own message charges, which we pass on at cost. You can start with the website only and add automation later.",
      },
    },
    {
      "@type": "Question",
      name: "Can you upgrade my existing clinic website instead?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. If you already have a website, we can add WhatsApp booking and reminders to it, or rebuild it if it is slow or not mobile-friendly.",
      },
    },
  ],
};

const BREADCRUMB_ITEMS = [
  { name: "Home", url: SITE_CONFIG.company.siteUrl },
  { name: "Clinic Websites", url: PAGE_URL },
];

export const metadata: Metadata = {
  title: "Clinic Websites with WhatsApp Booking — Coimbatore",
  description:
    "Websites for dental, skin and physiotherapy clinics in Coimbatore, with WhatsApp appointment booking and automatic reminders. From Rs.20,000.",
  keywords: [
    "clinic website coimbatore",
    "dental clinic website design",
    "whatsapp appointment booking clinic",
    "doctor website coimbatore",
    "appointment reminder whatsapp",
  ],
  // Personalised links (?clinic=...) all point Google at the one canonical page.
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: `Clinic Websites with WhatsApp Booking | ${SITE_CONFIG.company.name}`,
    description:
      "Let patients book on WhatsApp in 30 seconds, with automatic reminders. Built in Coimbatore.",
    url: PAGE_URL,
    siteName: SITE_CONFIG.company.name,
    locale: "en_IN",
    type: "website",
  },
};

/** Keeps only plain name characters from the ?clinic= link parameter. */
function cleanClinicName(raw: string | string[] | undefined): string {
  const value = Array.isArray(raw) ? raw[0] : raw;
  const cleaned = (value ?? "")
    .normalize("NFC")
    // \p{M} keeps Tamil/Hindi vowel signs; none of these characters can form markup.
    .replace(/[^\p{L}\p{M}\p{N} &.,'()-]/gu, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, MAX_CLINIC_NAME_LENGTH);
  return cleaned || DEFAULT_CLINIC_NAME;
}

interface ClinicsPageProps {
  searchParams: Promise<{ clinic?: string | string[] }>;
}

export default async function ClinicsPage({ searchParams }: ClinicsPageProps) {
  const clinicName = cleanClinicName((await searchParams).clinic);
  const isPersonalised = clinicName !== DEFAULT_CLINIC_NAME;
  const { whatsapp, phoneDisplay } = SITE_CONFIG.company;

  return (
    <>
      {/* Safe: JSON-LD is hardcoded structured data, no user input */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_SCHEMA) }}
      />
      <BreadcrumbSchema items={BREADCRUMB_ITEMS} />
      <Navbar />
      <main>
        {/* Hero */}
        <section className="bg-[#0a0a0a] text-white pt-32 pb-20 px-4">
          <div className="max-w-5xl mx-auto">
            <p className="text-xs font-semibold tracking-widest uppercase text-white/60 mb-4">
              {isPersonalised ? `Prepared for ${clinicName}` : `${SITE_CONFIG.company.name} · For clinics in ${SITE_CONFIG.company.city}`}
            </p>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
              Let patients book on WhatsApp{" "}
              <span className="text-white/60">in 30 seconds, any time of day.</span>
            </h1>
            <p className="text-lg text-white/70 max-w-2xl mb-8">
              We build websites for dental, skin and physiotherapy clinics with WhatsApp
              booking and automatic reminders, so fewer patients slip away to the clinic
              down the road.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#demo"
                className="bg-white text-black font-semibold px-6 py-3 rounded-full text-sm hover:bg-neutral-100 transition-colors"
              >
                Try the booking demo
              </a>
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-white/20 text-white font-semibold px-6 py-3 rounded-full text-sm hover:bg-white/10 transition-colors"
              >
                WhatsApp us
              </a>
            </div>
          </div>
        </section>

        {/* Problems */}
        <section className="bg-white py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-12 text-black">Where clinics lose patients</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {PROBLEMS.map(({ title, description }) => (
                <div key={title} className="bg-neutral-50 rounded-2xl p-6 border border-neutral-100">
                  <h3 className="font-bold text-lg mb-2 text-black">{title}</h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Demo */}
        <section id="demo" className="bg-neutral-50 py-20 px-4 scroll-mt-24">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-3 text-black">Try it as a patient</h2>
            <p className="text-neutral-500 mb-12 max-w-2xl">
              Pick a treatment, a date and a time. This is exactly what your patients would see.
            </p>
            <BookingDemo clinicName={clinicName} />
          </div>
        </section>

        {/* Pricing */}
        <section className="bg-[#0a0a0a] text-white py-20 px-4">
          <div className="max-w-5xl mx-auto">
            <h2 className="text-3xl font-bold mb-3">Simple, fixed pricing</h2>
            <p className="text-white/50 mb-12 max-w-2xl">
              Start with a website. Add automation whenever you are ready.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {PLANS.map((plan) => (
                <div
                  key={plan.name}
                  className={
                    "highlight" in plan && plan.highlight
                      ? "border border-white rounded-2xl p-8"
                      : "border border-white/10 rounded-2xl p-8"
                  }
                >
                  <p className="text-xs font-semibold tracking-widest uppercase text-white/60 mb-4">
                    {plan.name}
                  </p>
                  <p className="text-4xl font-bold mb-2">{plan.price}</p>
                  <p className="text-white/50 text-sm mb-6">{plan.note}</p>
                  <ul className="space-y-3 text-sm text-white/70">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-white/60 text-sm mt-8">
              Hosting and domain are billed separately.{" "}
              <Link href="/pricing" className="text-white/70 underline underline-offset-2">
                View all pricing
              </Link>
            </p>
          </div>
        </section>

        {/* FAQ */}
        <section className="bg-white py-20 px-4">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold mb-10 text-black">Questions doctors ask us</h2>
            <dl className="space-y-8">
              {FAQ_SCHEMA.mainEntity.map((item) => (
                <div key={item.name} className="border-b border-neutral-100 pb-8">
                  <dt className="font-bold text-lg text-black mb-3">{item.name}</dt>
                  <dd className="text-neutral-600 leading-relaxed">{item.acceptedAnswer.text}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* CTA */}
        <section className="bg-[#0a0a0a] text-white py-20 px-4 text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-bold mb-4">
              {isPersonalised ? `Want this live for ${clinicName}?` : "Want this for your clinic?"}
            </h2>
            <p className="text-white/60 mb-8">
              We are based in Coimbatore and happy to visit your clinic for a 10-minute walkthrough.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href={whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-black font-semibold px-8 py-4 rounded-full text-sm hover:bg-neutral-100 transition-colors"
              >
                WhatsApp {phoneDisplay}
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 border border-white/20 text-white font-semibold px-8 py-4 rounded-full text-sm hover:bg-white/10 transition-colors"
              >
                Contact form
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
