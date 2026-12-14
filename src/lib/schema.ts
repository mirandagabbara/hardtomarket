import { absoluteUrl, site } from "./site";

export type Faq = { q: string; a: string };

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": absoluteUrl("/#organization"),
    name: site.name,
    alternateName: "hardtomarket.com",
    url: site.url,
    logo: { "@type": "ImageObject", url: absoluteUrl("/logo.png"), width: 512, height: 512 },
    image: absoluteUrl("/og.png"),
    description: site.description,
    email: site.email,
    areaServed: "US",
    slogan: "Growth marketing and ads for RUO peptide brands",
    knowsAbout: [
      "Peptide marketing",
      "Research use only (RUO) advertising",
      "Meta, TikTok and Google Ads for restricted categories",
      "Email marketing automation",
      "SMS marketing and TCPA consent",
      "Affiliate program management",
      "Email deliverability (SPF, DKIM, DMARC)",
      "Telehealth marketing and LegitScript certification",
      "High-risk industry marketing",
    ],
    contactPoint: [{ "@type": "ContactPoint", contactType: "sales", email: site.email, areaServed: "US", availableLanguage: "English" }],
    sameAs: site.sameAs,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": absoluteUrl("/#website"),
    name: site.name,
    url: site.url,
    inLanguage: "en-US",
    publisher: { "@id": absoluteUrl("/#organization") },
  };
}

export function webPageSchema(name: string, description: string, path: string, type = "WebPage") {
  return {
    "@context": "https://schema.org",
    "@type": type,
    "@id": absoluteUrl(`${path}#webpage`),
    name,
    description,
    url: absoluteUrl(path),
    inLanguage: "en-US",
    isPartOf: { "@id": absoluteUrl("/#website") },
    about: { "@id": absoluteUrl("/#organization") },
  };
}

export function serviceSchema(name: string, description: string, path: string, serviceType: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": absoluteUrl(`${path}#service`),
    name,
    serviceType,
    description,
    url: absoluteUrl(path),
    areaServed: "US",
    audience: { "@type": "BusinessAudience", audienceType: "Research peptide brands and other high-risk businesses" },
    provider: { "@id": absoluteUrl("/#organization") },
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: absoluteUrl(it.path) })),
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
