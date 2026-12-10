export const SITE_CONFIG = {
  company: {
    name: "RYX Tech",
    shortName: "RYX",
    siteUrl: "https://ryxtech.in",
    // Public address shown on pages and in schema. Leads are delivered to
    // salesEmail (overridable with SALES_EMAIL). Change emails here only.
    email: "contact@ryxtech.in",
    salesEmail: "sales@ryxtech.in",
    // Canonical contact number. NAP consistency matters for local SEO and for the
    // answers AI engines give — never hardcode a number anywhere else, import this.
    phone: "+919003523067",
    phoneDisplay: "+91 90035 23067",
    whatsapp: "https://wa.me/919003523067",
    city: "Coimbatore",
    state: "Tamil Nadu",
    country: "India",
    timezone: "Asia/Kolkata",
    location: "Coimbatore, India",
    founded: "2025",
    tagline: "Build & Scale",
  },
  nav: [
    { label: "Home", href: "/" },
    { label: "About us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Portfolio", href: "/portfolio" },
    { label: "Case studies", href: "/case-studies" },
    { label: "Pricing", href: "/pricing" },
    { label: "Blog", href: "/blog" },
    { label: "Contact", href: "/contact" },
  ],
  social: {
    facebook: "",
    linkedin: "https://www.linkedin.com/company/ryx-tech/",
    twitter: "https://x.com/ryxdev",
    instagram: "https://www.instagram.com/ryx_tech/",
    github: "https://github.com/ryxdevsolution-stack",
  },
  team: [
    {
      name: "Sowmiya",
      role: "Founder & CEO",
      image: "/images/team-1.jpg",
      bio: "Leads client relationships, product strategy, and business growth. Drives every project from discovery to delivery.",
      portfolio: "https://sowmiya-portfolio-psi.vercel.app/",
    },
  ],
  stats: [
    { value: "4", label: "Projects Delivered" },
    { value: "4", label: "Industries Served" },
    { value: "7", label: "Platforms Shipped" },
    { value: "2025", label: "Founded" },
  ],
  technologies: [
    "Next.js",
    "React",
    "TypeScript",
    "Python",
    "Flask",
    "PostgreSQL",
    "Supabase",
    "Tailwind CSS",
    "Electron",
    "SQLite",
  ],
} as const;
