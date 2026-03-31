import type { Metadata } from "next";

const SITE_NAME = "JogarCasinoOnline";
const SITE_URL = "https://www.jogarcasinoonline.com";
const DEFAULT_DESCRIPTION = "Os melhores casinos online em Portugal em 2026. Compare bónus exclusivos, rodadas grátis e encontre o casino perfeito. Depósitos via Multibanco e MB Way.";

export function generateMetadata(params: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
}): Metadata {
  const title = params.title
    ? `${params.title} | ${SITE_NAME}`
    : `Melhores Casinos Online Portugal 2026 | ${SITE_NAME}`;
  const description = params.description || DEFAULT_DESCRIPTION;
  const url = params.path ? `${SITE_URL}${params.path}` : SITE_URL;

  return {
    title,
    description,
    keywords: [
      "casinos online Portugal",
      "melhores casinos online",
      "bónus casino Portugal",
      "casino online Portugal 2026",
      "rodadas grátis",
      "slots online Portugal",
      "casino com Multibanco",
      "casino MB Way",
      "jogo online legal Portugal",
      "SRIJ casinos",
      "bónus sem depósito",
      "casino ao vivo Portugal",
    ],
    authors: [{ name: SITE_NAME }],
    creator: SITE_NAME,
    publisher: SITE_NAME,
    robots: params.noIndex ? "noindex, nofollow" : "index, follow",
    alternates: {
      canonical: url,
      languages: {
        "pt-PT": url,
      },
    },
    openGraph: {
      type: "website",
      locale: "pt_PT",
      url,
      siteName: SITE_NAME,
      title,
      description,
      images: [
        {
          url: params.image || `${SITE_URL}/images/og-image.jpg`,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [params.image || `${SITE_URL}/images/og-image.jpg`],
    },
  };
}

export function generateCasinoSchema(casino: {
  name: string;
  rating: number;
  votes: number;
  description: string;
  url: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Review",
    itemReviewed: {
      "@type": "Organization",
      name: casino.name,
      url: casino.url,
    },
    reviewRating: {
      "@type": "Rating",
      ratingValue: (casino.rating / 20).toFixed(1),
      bestRating: "5",
      worstRating: "1",
    },
    author: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
    },
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: (casino.rating / 20).toFixed(1),
      reviewCount: casino.votes,
      bestRating: "5",
      worstRating: "1",
    },
  };
}

export function generateFAQSchema(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.url}`,
    })),
  };
}

export function generateWebsiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: DEFAULT_DESCRIPTION,
    inLanguage: "pt-PT",
    potentialAction: {
      "@type": "SearchAction",
      target: `${SITE_URL}/search?q={search_term_string}`,
      "query-input": "required name=search_term_string",
    },
  };
}
