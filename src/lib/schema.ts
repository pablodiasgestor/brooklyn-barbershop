import { SITE } from "@/lib/site";

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "HairSalon",
  name: SITE.name,
  description:
    "Barbearia no Porto Meira em Foz do Iguaçu, especializada em corte masculino, degradê, barba, corte social, corte infantil e acabamento.",
  telephone: SITE.phoneIntl,
  url: "/",
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE.address.street,
    addressLocality: SITE.address.city,
    addressRegion: SITE.address.state,
    postalCode: SITE.address.zip,
    addressCountry: "BR",
  },
  areaServed: { "@type": "City", name: SITE.address.city },
  priceRange: "$$",
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: SITE.rating.value.toString(),
    reviewCount: SITE.rating.count.toString(),
  },
  makesOffer: [
    "Corte masculino",
    "Corte degradê",
    "Barba",
    "Corte social",
    "Corte infantil",
  ].map((name) => ({
    "@type": "Offer",
    itemOffered: { "@type": "Service", name },
  })),
};

export function faqSchema(items: { q: string; a: string }[]) {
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
