import type { Metadata } from "next";

export const BASE_URL = "https://arutechconsultancy.com";
export const SITE_NAME = "Arutech Consultancy Services LLP";
/** Must match the title template in app/layout.tsx. */
export const TITLE_SUFFIX = " | Arutech";

type PageMetaInput = {
  /** Path starting with "/", e.g. "/services/seo". */
  path: string;
  /** Title WITHOUT the brand suffix (the layout template adds " | Arutech"). Keep it under ~50 chars. */
  title: string;
  /** Keep it under ~160 chars so Google doesn't cut it off. */
  description: string;
  keywords?: string[];
  /** Optional page-specific share image (absolute URL or path). Defaults to the site OG image. */
  image?: string;
};

/**
 * Page metadata with its own canonical URL, Open Graph and Twitter tags.
 * Without this, Next.js reuses the homepage's og:title / og:url on every page,
 * so shared links show the homepage instead of the page itself.
 */
export function pageMeta({ path, title, description, keywords, image }: PageMetaInput): Metadata {
  const url = `${BASE_URL}${path === "/" ? "" : path}`;
  const fullTitle = `${title}${TITLE_SUFFIX}`;
  const images = [image ?? "/opengraph-image"];
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: SITE_NAME,
      url,
      title: fullTitle,
      description,
      images,
    },
    twitter: {
      card: "summary_large_image",
      site: "@arutech_consult",
      creator: "@arutech_consult",
      title: fullTitle,
      description,
      images,
    },
  };
}

const provider = {
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  name: SITE_NAME,
  url: BASE_URL,
};

/** schema.org Service for a /services/* page. */
export function serviceSchema(input: { path: string; name: string; description: string; serviceType: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url: `${BASE_URL}${input.path}`,
    provider,
    areaServed: { "@type": "Country", name: "India" },
  };
}

/** schema.org BreadcrumbList, e.g. [["Home","/"],["Services","/#services"],["SEO","/services/seo"]]. */
export function breadcrumbSchema(items: [name: string, path: string][]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: `${BASE_URL}${path === "/" ? "" : path}`,
    })),
  };
}
