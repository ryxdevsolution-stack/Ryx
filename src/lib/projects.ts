/**
 * Curated portfolio projects — the single source of truth for /portfolio.
 *
 * Previously the portfolio was generated entirely from the GitHub API, which meant
 * products without a public repo (Acadrix) could not be shown at all, and ordering
 * was dictated by `updated_at`. This module inverts that: we own the list, and
 * GitHub is optional enrichment (see `enrichProjects` in ./github).
 *
 * To add a project: append an entry here. A repo is not required.
 */

/**
 * Whether the `liveUrl` is reachable today.
 * `launching` renders the domain without a link and shows a "Launching soon" badge —
 * deliberate staging, not an unfinished entry. Flip to "live" when DNS resolves.
 */
export type LiveStatus = "live" | "launching";

export interface Project {
  /** Stable id — also the screenshot filename and the modal anchor. */
  slug: string;
  name: string;
  /** Short label above the title, e.g. "Billing SaaS". */
  category: string;
  /** One line shown on the card. Keep under ~90 chars so it never wraps past 2 lines. */
  tagline: string;
  /** Full copy shown in the project modal. */
  description: string;
  /** Public URL. Rendered as a link only when `liveStatus` is "live". */
  liveUrl: string;
  liveStatus: LiveStatus;
  /** Repo name inside the GitHub org, or null for products with no public repo. */
  repo: string | null;
  /** Real technologies, verified against the repo's language stats / README. */
  stack: readonly string[];
  /** Path under /public/portfolio, or null to render the branded fallback poster. */
  preview: string | null;
  /** Year the work shipped. */
  year: string;
  /** Product we own and sell vs. work delivered for a client. */
  kind: "product" | "client";
  /** Featured projects render at double width on desktop. */
  featured?: boolean;
  /**
   * Hex accent used by the fallback poster when there is no screenshot yet.
   * Purely presentational — it keeps the grid from reading as five empty tiles.
   */
  accent: string;
}

export const GITHUB_ORG = "ryxdevsolution-stack";

export const PROJECTS: readonly Project[] = [
  {
    slug: "valoryx",
    name: "Valoryx",
    category: "Billing SaaS",
    tagline: "Offline-first GST billing and inventory for Indian retail.",
    description:
      "Valoryx is an offline-first billing and inventory platform built for Indian retailers. It supports GST invoicing, multi-branch stock management, thermal receipt printing, and Razorpay payment integration — packaged as an Electron desktop app that writes bills locally in milliseconds and syncs to the cloud automatically when a connection returns.",
    liveUrl: "https://valoryx.ryxtech.in",
    liveStatus: "live",
    repo: "Valoryx",
    stack: ["React", "TypeScript", "Python", "PostgreSQL", "Electron"],
    preview: "/portfolio/valoryx.webp",
    year: "2025",
    kind: "product",
    accent: "#6366F1",
    featured: true,
  },
  {
    slug: "acadrix",
    name: "Acadrix",
    category: "School Management SaaS",
    tagline: "Multi-role campus platform for K–12 institutions in India.",
    description:
      "Acadrix is a multi-role school management platform for K–12 institutions — one system covering academics, analytics, and assessments across staff, parent, and student sign-in. Built as an installable PWA so attendance and marks entry keep working on unreliable campus networks.",
    liveUrl: "https://acadrix.ryxtech.in",
    liveStatus: "live",
    repo: null,
    stack: ["React", "TypeScript", "PWA", "PostgreSQL"],
    preview: "/portfolio/acadrix.webp",
    year: "2025",
    kind: "product",
    accent: "#2563EB",
    featured: true,
  },
  {
    slug: "suitezai",
    name: "SuiteZai",
    category: "AI Document SaaS",
    tagline: "AI invoice and quotation generator that runs in the browser.",
    description:
      "SuiteZai turns a receipt or a sentence into a finished invoice, quotation or proposal in about thirty seconds. An OCR scanner reads uploaded documents and auto-fills line items, an AI writer drafts descriptions and terms, and 30+ templates cover 50+ currencies with digital signatures and shareable tracked links. Document generation runs client-side in the browser rather than on a server, so nothing sensitive is stored remotely. Shipped as a freemium product with Free, Pro and Business tiers.",
    liveUrl: "https://www.suitezai.com",
    liveStatus: "live",
    repo: null,
    stack: ["Next.js", "React", "TypeScript", "AI OCR", "Vercel"],
    preview: "/portfolio/suitezai.webp",
    year: "2026",
    kind: "product",
    accent: "#1D4ED8",
  },
  {
    slug: "srt-digital",
    name: "SRT Digital Solutions",
    category: "Marketing Agency Platform",
    tagline: "Healthcare marketing site with a Supabase-backed custom CMS.",
    description:
      "A lead-generation platform for SRT Digital Solutions, a healthcare-focused digital marketing agency in Coimbatore. Built as a fast static frontend with GSAP scroll animation, a multi-step consultation funnel with reCAPTCHA, and a custom CMS on Supabase so the team edits services, portfolio entries and blog posts without a developer. Ships 26 distinct structured-data types — LocalBusiness, FAQPage, HowTo and service schema — for search and AI answer visibility.",
    liveUrl: "https://srtdigitalsolutions.com",
    liveStatus: "live",
    repo: null,
    stack: ["JavaScript", "Bootstrap", "GSAP", "Supabase", "Custom CMS"],
    preview: "/portfolio/srt-digital.webp",
    year: "2026",
    kind: "client",
    accent: "#06B6D4",
  },
  {
    slug: "bigteam",
    name: "BigTeam",
    category: "Community Platform",
    tagline: "Commission tracking, content feeds and live admin dashboards.",
    description:
      "BigTeam is a full-stack team engagement platform with commission tracking, content feeds, Zoom meeting scheduling, ad management, and a real-time admin dashboard.",
    liveUrl: "https://bigteam.ryxtech.in",
    liveStatus: "launching",
    repo: "bigteam",
    stack: ["React", "TypeScript", "Flask", "PostgreSQL", "Supabase"],
    preview: null,
    year: "2025",
    kind: "product",
    accent: "#7C3AED",
  },
  {
    slug: "garment-os",
    name: "Garment OS",
    category: "Manufacturing ERP",
    tagline: "Multi-tenant production tracking for garment factories.",
    description:
      "Garment OS is a multi-tenant production-tracking ERP for garment factories. A Next.js static-export frontend served by nginx, a FastAPI backend, PostgreSQL 16, JWT auth with no server-side sessions, and APScheduler running background jobs in its own process — deliberately built without Redis, Celery or Kubernetes.",
    liveUrl: "https://garmentos.ryxtech.in",
    liveStatus: "launching",
    repo: "mvp-erp",
    stack: ["Next.js", "FastAPI", "PostgreSQL", "Docker"],
    preview: null,
    year: "2025",
    kind: "product",
    accent: "#F59E0B",
  },
  {
    slug: "jb-web",
    name: "JB Web",
    category: "Car Rental Platform",
    tagline: "Editable fleet marketing site with a Django REST backend.",
    description:
      "A car-rental marketing site with an editable frontend — inline content editing and fleet management — backed by a Django REST API with JWT auth, and Supabase for Postgres and image storage. Tested end to end with pytest on the backend and Vitest on the frontend.",
    liveUrl: "https://jbweb.ryxtech.in",
    liveStatus: "launching",
    repo: "JB-Web",
    stack: ["React", "TypeScript", "Django REST", "Supabase"],
    preview: null,
    year: "2025",
    kind: "client",
    accent: "#0EA5E9",
  },
] as const;

/** Hero counters — derived so they can never drift from the list below them. */
export function getPortfolioStats() {
  const live = PROJECTS.filter((p) => p.liveStatus === "live").length;
  const technologies = new Set(PROJECTS.flatMap((p) => p.stack)).size;
  return [
    { value: String(PROJECTS.length), label: "Projects" },
    { value: String(live), label: "Live now" },
    { value: `${technologies}+`, label: "Technologies" },
  ] as const;
}
