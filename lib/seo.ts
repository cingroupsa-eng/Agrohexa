import { faq, servicios, site } from "@/content/site";

/** true si el valor todavía es un placeholder "[...]" sin completar. */
export const isPlaceholder = (v: unknown): boolean => typeof v === "string" && /\[[^\]]*\]/.test(v);

/** Devuelve el valor solo si ya es un dato real. */
const real = <T,>(v: T): T | undefined => (isPlaceholder(v) ? undefined : v);

export const absoluteUrl = (path = "/") => new URL(path, site.url).toString();

/** Datos estructurados de la empresa (LocalBusiness). Omite los campos sin completar. */
export function localBusinessSchema() {
  const address = {
    "@type": "PostalAddress",
    streetAddress: real(site.address.street),
    addressLocality: real(site.address.city),
    addressRegion: real(site.address.region),
    addressCountry: site.address.country,
  };
  const lat = real(site.geo.lat);
  const lng = real(site.geo.lng);
  return {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": absoluteUrl("/#empresa"),
    name: site.name,
    legalName: site.legalName,
    description: site.description,
    slogan: site.tagline,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/icon.svg"),
    image: absoluteUrl("/opengraph-image"),
    email: site.email,
    telephone: real(site.phone),
    foundingDate: String(site.foundedYear),
    areaServed: { "@type": "Country", name: "Paraguay" },
    address,
    geo: lat && lng ? { "@type": "GeoCoordinates", latitude: lat, longitude: lng } : undefined,
    openingHours: real(site.hours),
    sameAs: [site.instagram.url, site.facebook, site.linkedin].filter(Boolean),
    makesOffer: servicios.map((s) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name: s.title, url: absoluteUrl(`/servicios/${s.slug}`) },
    })),
  };
}

/** FAQPage solo con las respuestas que ya están completas. */
export function faqSchema() {
  const items = faq.items.filter((i) => !isPlaceholder(i.a));
  if (items.length === 0) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((i) => ({
      "@type": "Question",
      name: i.q,
      acceptedAnswer: { "@type": "Answer", text: i.a },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.name,
      item: absoluteUrl(it.path),
    })),
  };
}

export function serviceSchema(s: { title: string; seoDescription: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: s.title,
    description: s.seoDescription,
    url: absoluteUrl(`/servicios/${s.slug}`),
    areaServed: { "@type": "Country", name: "Paraguay" },
    provider: { "@id": absoluteUrl("/#empresa") },
  };
}
