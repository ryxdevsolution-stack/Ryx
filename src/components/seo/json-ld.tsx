import { SITE_CONFIG } from "@/lib/site-config";

const { siteUrl, name, email, phone } = SITE_CONFIG.company;

/** Reference the Organization defined once in layout.tsx instead of redeclaring it. */
export const ORG_REF = { "@id": `${siteUrl}/#organization` } as const;
export const WEBSITE_REF = { "@id": `${siteUrl}/#website` } as const;

/**
 * Serialise for embedding in a <script> tag.
 *
 * Escaping `<` closes the one real injection vector in JSON-LD: a literal
 * "</script>" inside any string value would otherwise terminate the tag early and
 * let the remainder parse as HTML. `<` is still valid JSON and parsers read
 * it identically, so no consumer is affected.
 */
function serialize(data: object): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

/** Renders a JSON-LD block. Callers pass build-time constants. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serialize(data) }}
    />
  );
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * FAQPage schema — the highest-leverage markup for answer engines, which quote
 * question/answer pairs far more readily than prose.
 */
export function faqSchema(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

interface WebPageOptions {
  path: string;
  title: string;
  description: string;
  /** The primary entity this page is about — helps engines place it in a topic graph. */
  about?: string;
  aboutDescription?: string;
}

/**
 * WebPage node with a speakable spec. `speakable` marks which selectors carry the
 * quotable answer, which is what voice and generative engines read out.
 */
export function webPageSchema({
  path,
  title,
  description,
  about,
  aboutDescription,
}: WebPageOptions) {
  const url = `${siteUrl}${path}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}/#webpage`,
    url,
    name: title,
    description,
    isPartOf: WEBSITE_REF,
    publisher: ORG_REF,
    inLanguage: "en-IN",
    speakable: {
      "@type": "SpeakableSpecification",
      cssSelector: ["h1", ".speakable", "dl dt", "dl dd"],
    },
    ...(about && {
      about: {
        "@type": "Thing",
        name: about,
        ...(aboutDescription && { description: aboutDescription }),
      },
    }),
  };
}

/** ContactPage + the canonical contact details, kept in sync with site-config. */
export function contactPageSchema(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "ContactPage",
    "@id": `${siteUrl}${path}/#webpage`,
    url: `${siteUrl}${path}`,
    name: `Contact ${name}`,
    isPartOf: WEBSITE_REF,
    inLanguage: "en-IN",
    mainEntity: {
      ...ORG_REF,
      "@type": "Organization",
      name,
      email,
      telephone: phone,
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "Sales",
          telephone: phone,
          email,
          availableLanguage: ["English", "Tamil"],
          areaServed: ["IN", "Worldwide"],
        },
      ],
    },
  };
}
