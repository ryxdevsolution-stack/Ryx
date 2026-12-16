import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import localFont from "next/font/local";
import { ThemeProvider } from "next-themes";
import { Toaster } from "sonner";
import dynamic from "next/dynamic";
import { ParallaxProvider } from "@/components/ryx/parallax-provider";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

import { ChatWidgetLoader } from "@/components/ui/chat-widget-loader";

const ScrollProgress = dynamic(
  () => import("@/components/ryx/scroll-progress").then((m) => ({ default: m.ScrollProgress })),
  { loading: () => null }
);

import { RibbonsWrapper } from "@/components/ui/ribbons-wrapper";
import "./globals.css";
import { SITE_CONFIG } from "@/lib/site-config";

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
  preload: true,
});

const greatVibes = localFont({
  src: [
    {
      path: "../fonts/GreatVibes-Regular.woff2",
      weight: "400",
      style: "normal",
    },
  ],
  variable: "--font-script",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
}

// Top-tier SEO metadata
export const metadata: Metadata = {
  title: {
    default: "RYX Tech — Custom Software Development Company in India",
    template: "%s | RYX Tech",
  },
  description:
    "RYX Tech builds custom software for Indian businesses — bespoke ERP, GST billing, web applications and business automation. Fixed scope, no licence fees, direct developer access. Based in Coimbatore, delivering across India.",
  keywords: [
    // Custom / software development — primary national head terms
    "custom software development", "custom software development company",
    "custom software development company in india", "custom software development services",
    "software development company", "software development company in india",
    "bespoke software development", "enterprise software development india",
    "custom application development", "software product development company",
    "business process automation company india", "custom erp development india",
    "internal tools development", "legacy software modernization",
    // Product
    "billing software india", "GST billing software", "GST invoicing app", "offline billing software",
    "Valoryx billing", "invoice software coimbatore", "billing app tamil nadu",
    // Services
    "web development coimbatore", "website design coimbatore",
    "full-stack web applications", "business website coimbatore", "landing page design india",
    "flask python web development", "react developer coimbatore",
    "next.js development company india",
    "supabase developer india", "UI UX design coimbatore",
    // Digital Marketing
    "digital marketing coimbatore", "social media marketing coimbatore",
    "google ads coimbatore", "meta ads india", "facebook ads coimbatore",
    "instagram marketing coimbatore", "digital marketing agency coimbatore",
    "seo services coimbatore", "content marketing india",
    // Geo
    "software company coimbatore", "IT company coimbatore", "tech startup coimbatore",
    "web developer coimbatore", "app developer tamil nadu", "software development tamil nadu",
  ],
  authors: [{ name: "RYX Tech", url: "https://ryxtech.in" }],
  creator: "RYX Tech",
  publisher: "RYX Tech",
  metadataBase: new URL("https://ryxtech.in"),
  alternates: {
    canonical: "https://ryxtech.in",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://ryxtech.in",
    siteName: "RYX Tech",
    title: "RYX Tech — Custom Software Development Company in India",
    description:
      "Custom software built to your process: ERP, GST billing, web applications and automation. You own the code and talk straight to the developers. Coimbatore-based, delivering across India.",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "RYX Tech — Build & Scale",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@ryxdev",
    creator: "@ryxdev",
    title: "RYX Tech — Custom Software Development Company in India",
    description:
      "Custom software, ERP, GST billing and web apps for Indian businesses. Own the code, no licence fees, direct developer access.",
    images: ["/og-image.jpg"],
  },
  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/RYX_Logo.png?v=2", type: "image/png", sizes: "1024x1024" },
    ],
    shortcut: "/RYX_Logo.png?v=2",
    apple: [{ url: "/RYX_Logo.png?v=2", sizes: "1024x1024", type: "image/png" }],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // Geo targeting
  other: {
    "geo.region": "IN-TN",
    "geo.placename": "Coimbatore, Tamil Nadu, India",
    "geo.position": "11.0168;76.9558",
    "ICBM": "11.0168, 76.9558",
    "language": "English",
    "rating": "general",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Structured data — LocalBusiness + Organization + WebSite for full schema graph
  const structuredData = [
    {
      "@context": "https://schema.org",
      "@type": ["LocalBusiness", "ProfessionalService"],
      "@id": "https://ryxtech.in/#business",
      "name": "RYX Tech",
      "alternateName": "RYX",
      "url": "https://ryxtech.in",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ryxtech.in/RYX_Logo.png?v=2",
        "width": 1024,
        "height": 1024,
      },
      "image": "https://ryxtech.in/og-image.jpg",
      "description": "RYX Tech builds billing software, full-stack web applications, and business websites for companies in Coimbatore, India and worldwide.",
      "foundingDate": "2025",
      "address": {
        "@type": "PostalAddress",
        "streetAddress": "Coimbatore",
        "addressLocality": "Coimbatore",
        "addressRegion": "Tamil Nadu",
        "postalCode": "641001",
        "addressCountry": "IN",
      },
      "geo": {
        "@type": "GeoCoordinates",
        "latitude": 11.0168,
        "longitude": 76.9558,
      },
      "contactPoint": [
        {
          "@type": "ContactPoint",
          "contactType": "Customer Service",
          "telephone": "+91-9003523067",
          "email": SITE_CONFIG.company.email,
          "availableLanguage": ["English", "Tamil"],
          "areaServed": ["IN", "Worldwide"],
        },
        {
          "@type": "ContactPoint",
          "contactType": "Sales",
          "url": "https://wa.me/919003523067",
          "contactOption": "TollFree",
        },
      ],
      "sameAs": [
        "https://github.com/ryxdevsolution-stack",
        "https://www.instagram.com/ryx_tech/",
        "https://www.linkedin.com/company/ryx-tech/",
        "https://x.com/ryxdev",
      ],
      "areaServed": [
        { "@type": "Country", "name": "India" },
        { "@type": "AdministrativeArea", "name": "Tamil Nadu" },
        { "@type": "City", "name": "Coimbatore" },
        { "@type": "AdministrativeArea", "name": "Worldwide" },
      ],
      "hasOfferCatalog": {
        "@type": "OfferCatalog",
        "name": "RYX Services",
        "itemListElement": [
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Billing & Inventory Software (Valoryx)", "description": "Offline-first GST-compliant billing, invoicing, inventory management with multi-branch support and thermal printing." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Full-Stack Web Applications", "description": "React and Flask-based web platforms with admin dashboards, analytics, role-based access, and payment integration." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "Business Websites & Landing Pages", "description": "SEO-optimized, responsive websites with WhatsApp integration and lead generation for small businesses." } },
          { "@type": "Offer", "itemOffered": { "@type": "Service", "name": "UI/UX Design", "description": "User interface and experience design using Figma." } },
        ],
      },
      "numberOfEmployees": { "@type": "QuantitativeValue", "value": 3 },
      "priceRange": "₹₹",
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": "https://ryxtech.in/#organization",
      "name": "RYX Tech",
      // Entity disambiguation. A similarly-named company ranks on overlapping queries,
      // so these fields pin down exactly which organisation this is. Positive identity
      // signals only — naming the other brand here would just associate us with it.
      "legalName": "RYX Tech",
      "alternateName": ["RYX", "RYX Technologies", "Ryx Tech Coimbatore"],
      "description": "RYX Tech is a custom software development company founded in 2025 and based in Coimbatore, Tamil Nadu, India. It builds bespoke ERP systems, GST billing software, web applications, and business process automation for Indian small and medium businesses.",
      "disambiguatingDescription": "A custom software development studio founded in 2025 in Coimbatore, Tamil Nadu, India, known for the Valoryx offline-first GST billing product.",
      "foundingDate": "2025",
      "foundingLocation": {
        "@type": "Place",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Coimbatore",
          "addressRegion": "Tamil Nadu",
          "addressCountry": "IN",
        },
      },
      "knowsAbout": [
        "Custom software development",
        "Enterprise resource planning",
        "GST billing and invoicing software",
        "Business process automation",
        "Web application development",
        "React and Next.js development",
        "Python automation",
        "Offline-first application architecture",
      ],
      "url": "https://ryxtech.in",
      "logo": {
        "@type": "ImageObject",
        "url": "https://ryxtech.in/RYX_Logo.png?v=2",
        "width": 1024,
        "height": 1024,
      },
      "sameAs": [
        "https://github.com/ryxdevsolution-stack",
        "https://www.instagram.com/ryx_tech/",
        "https://www.linkedin.com/company/ryx-tech/",
        "https://x.com/ryxdev",
      ],
      "contactPoint": {
        "@type": "ContactPoint",
        "contactType": "customer support",
        "telephone": "+91-9003523067",
        "email": SITE_CONFIG.company.email,
        "availableLanguage": ["English", "Tamil"],
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": "https://ryxtech.in/#website",
      "url": "https://ryxtech.in",
      "name": "RYX Tech",
      "description": "Custom software company in Coimbatore — web apps, GST billing, and business websites.",
      "publisher": { "@id": "https://ryxtech.in/#organization" },
      "potentialAction": {
        "@type": "SearchAction",
        "target": {
          "@type": "EntryPoint",
          "urlTemplate": "https://ryxtech.in/blog?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    },
  ];

  return (
    <html lang="en-IN" suppressHydrationWarning>
      <head>
        {/* GTM is the first third-party request; open its connection early. */}
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        {/* Safe: hardcoded GTM snippet, no user input involved */}
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5ZPXN27C');`,
          }}
        />
        {/* End Google Tag Manager */}
        {/* Safe: JSON-LD is our own hardcoded structured data, no user input */}
        {structuredData.map((schema, i) => (
          <script
            key={i}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
      </head>
      <body className={`${geist.variable} ${greatVibes.variable} font-sans antialiased bg-background text-foreground`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5ZPXN27C"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem={true}
          disableTransitionOnChange={true}
        >
          <ScrollProgress />
          <RibbonsWrapper />
          <ParallaxProvider>
            {children}
          </ParallaxProvider>
          <ChatWidgetLoader />
          <Toaster richColors position="top-right" />
        </ThemeProvider>
        <GoogleAnalytics />
      </body>
    </html>
  );
}
