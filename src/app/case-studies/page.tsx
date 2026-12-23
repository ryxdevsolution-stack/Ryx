import type { Metadata } from "next";
import Image from "next/image";
import { ArrowUpRight, Check } from "lucide-react";
import { Navbar } from "@/components/ryx/navbar";
import { Footer } from "@/components/ryx/sections/footer";
import { ContactCTASection } from "@/components/ryx/sections/contact-cta";
import { ProcessStepsSection } from "@/components/ryx/sections/process-steps";
import { SectionLabel } from "@/components/ryx/section-label";
import { ScriptText } from "@/components/ryx/script-text";
import { Particles } from "@/components/ui/particles";
import { BreadcrumbSchema } from "@/components/seo/breadcrumb-schema";
import { PROJECTS, type Project } from "@/lib/projects";
import { SITE_CONFIG } from "@/lib/site-config";

const PAGE_URL = `${SITE_CONFIG.company.siteUrl}/case-studies`;
const PAGE_TITLE = "Case Studies — How RYX Tech Builds Software";
const PAGE_DESCRIPTION =
  "How RYX Tech builds software, shown on three live products: Valoryx GST billing, Acadrix school management and SuiteZai AI invoicing. The problem, what we built and the key decision behind each.";

const BREADCRUMB_ITEMS = [
  { name: "Home", url: SITE_CONFIG.company.siteUrl },
  { name: "Case Studies", url: PAGE_URL },
];

/**
 * Build stories for products we own. Name, URL, stack and screenshot come from
 * PROJECTS so this page and /portfolio can never disagree.
 *
 * Every line must be a fact we can stand behind (marketing/BRAND-BRIEF.md):
 * no numbers, no client names, no quotes. A client case study is added only
 * with the client's written permission.
 */
interface BuildStory {
  slug: Project["slug"];
  audience: string;
  problem: string;
  built: readonly string[];
  decision: string;
}

const BUILD_STORIES: readonly BuildStory[] = [
  {
    slug: "valoryx",
    audience: "Shops and small retailers",
    problem:
      "Billing can't stop when the internet does. A counter that waits on a slow connection loses the queue.",
    built: [
      "GST invoices and billing at the counter",
      "Thermal receipt printing",
      "Stock tracking, with low-stock items highlighted in red",
    ],
    decision:
      "Bills are written on the counter's own machine first, as a desktop app, and sync to the cloud when the connection returns.",
  },
  {
    slug: "acadrix",
    audience: "K–12 schools",
    problem:
      "Fees, attendance, exams and parent messages often sit in separate tools, so the office ends up reconciling them by hand.",
    built: [
      "Attendance, fees, exams, report cards and timetable in one place",
      "Separate sign-in for staff, parents and students",
      "Parent communication from the same system",
    ],
    decision:
      "Built as an installable web app, so attendance and marks entry keep working on unreliable campus networks.",
  },
  {
    slug: "suitezai",
    audience: "Freelancers and small businesses",
    problem:
      "Turning a receipt or a quick note into an invoice or quotation usually means retyping everything.",
    built: [
      "A scanner that reads an uploaded receipt and fills the line items",
      "An AI writer that drafts descriptions and terms",
      "Templates with digital signatures and shareable links",
    ],
    decision:
      "Documents are generated in the browser, so nothing sensitive is stored on a server.",
  },
];

const STORIES = BUILD_STORIES.flatMap((story) => {
  const project = PROJECTS.find((p) => p.slug === story.slug);
  return project ? [{ ...story, project }] : [];
});

const HOST_PATTERN = /^https?:\/\/(www\.)?/;

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    title: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    url: PAGE_URL,
    siteName: "RYX Tech",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630, alt: "RYX Tech case studies" }],
  },
};

export default function CaseStudiesPage() {
  return (
    <>
      <BreadcrumbSchema items={BREADCRUMB_ITEMS} />
      <Navbar />
      <main>
        {/* ── Hero ─────────────────────────────────────────────────────── */}
        <section className="ig-section-dark relative overflow-hidden" data-no-ribbon>
          <Particles quantity={250} staticity={20} ease={50} size={0.6} color="#ffffff" vx={0} vy={0} />
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-36 pb-24">
            <SectionLabel text="Case studies" variant="dark" />
            <h1 className="ig-heading-1 mt-6 max-w-4xl">
              How we build, <ScriptText>shown on live products</ScriptText>
            </h1>
            <p className="mt-6 max-w-2xl text-lg sm:text-xl text-white/70 leading-relaxed">
              We publish a client case study only with the client&apos;s written permission.
              Until then, here are three products we designed, built and run ourselves.
              Each one is live, so you can open it and try it.
            </p>
            <nav aria-label="Case studies on this page" className="mt-10 flex flex-wrap gap-3">
              {STORIES.map(({ project }) => (
                <a
                  key={project.slug}
                  href={`#${project.slug}`}
                  className="ig-pill-btn border-white/20 text-white hover:bg-white/10"
                >
                  {project.name}
                </a>
              ))}
            </nav>
          </div>
        </section>

        {/* ── Build stories ───────────────────────────────────────────── */}
        <section className="ig-section-white py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto flex flex-col gap-24 sm:gap-32">
            {STORIES.map(({ project, audience, problem, built, decision }, i) => (
              <article
                key={project.slug}
                id={project.slug}
                className="scroll-mt-28 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center"
              >
                {/* Screenshot from the running site */}
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Open ${project.name} live`}
                  className={`reveal group relative block overflow-hidden rounded-3xl bg-ig-dark aspect-[16/10] shadow-2xl ${
                    i % 2 === 1 ? "lg:order-2" : ""
                  }`}
                  style={{ backgroundColor: project.accent }}
                >
                  {project.preview && (
                    <Image
                      src={project.preview}
                      alt={`${project.name} screenshot, captured from the live site`}
                      fill
                      sizes="(min-width: 1024px) 50vw, 100vw"
                      className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                    />
                  )}
                  <span className="absolute top-4 left-4 rounded-full bg-black/60 px-3 py-1 font-mono text-xs text-white backdrop-blur">
                    {project.liveUrl.replace(HOST_PATTERN, "")}
                  </span>
                  <span className="absolute top-4 right-4 flex items-center gap-1.5 rounded-full bg-black/60 px-3 py-1 text-xs text-white backdrop-blur">
                    <span className="h-1.5 w-1.5 rounded-full bg-ig-green" />
                    Live
                  </span>
                </a>

                {/* The story */}
                <div className="reveal">
                  <p className="text-xs font-semibold tracking-widest uppercase text-ig-text-muted">
                    {project.category} · {project.year} · For {audience.toLowerCase()}
                  </p>
                  <h2 className="ig-heading-2 mt-3">{project.name}</h2>

                  <p className="mt-6 text-xl sm:text-2xl font-medium leading-snug text-black">
                    {problem}
                  </p>

                  <h3 className="mt-8 text-sm font-semibold uppercase tracking-wider text-ig-text-muted">
                    What we built
                  </h3>
                  <ul className="mt-3 flex flex-col gap-3">
                    {built.map((item) => (
                      <li key={item} className="flex gap-3 ig-body text-neutral-700">
                        <Check size={18} className="mt-1 flex-shrink-0 text-ig-green" aria-hidden />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 rounded-2xl border-l-4 border-black bg-ig-light px-5 py-4">
                    <p className="text-sm font-semibold text-black">The key decision</p>
                    <p className="mt-1 ig-body text-neutral-700">{decision}</p>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-ig-border-light px-3 py-1 text-xs text-neutral-600"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="ig-pill-btn-dark mt-8"
                  >
                    Try {project.name} live
                    <ArrowUpRight size={16} aria-hidden />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ── How client work runs ────────────────────────────────────── */}
        <ProcessStepsSection />

        <section className="ig-section-dark py-16 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="ig-card-dark p-6">
              <p className="text-lg font-medium text-white">You own the source code</p>
              <p className="mt-2 ig-body-sm text-white/60">
                For work we build for you, the full source code is handed over on final payment.
              </p>
            </div>
            <div className="ig-card-dark p-6">
              <p className="text-lg font-medium text-white">An honest answer first</p>
              <p className="mt-2 ig-body-sm text-white/60">
                Tell us what takes your team too long, and we&apos;ll tell you honestly whether
                software can fix it.
              </p>
            </div>
          </div>
        </section>

        <ContactCTASection />
      </main>
      <Footer />
    </>
  );
}
