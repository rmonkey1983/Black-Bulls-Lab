/**
 * lib/jsonld.ts
 * Schema JSON-LD per le pagine format.
 */

interface FormatServiceJsonLdProps {
  name: string;
  description: string;
  image: string;
  url: string;
  price?: number;
  audience?: string;
  serviceType?: string;
}

export function getFormatServiceJsonLd({
  name,
  description,
  image,
  url,
  price,
  audience = "Adulti, gruppi privati e team aziendali",
  serviceType = "Dinner show immersivo",
}: FormatServiceJsonLdProps) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    description,
    image,
    url,
    serviceType,
    areaServed: {
      "@type": "City",
      name: "Torino",
      addressCountry: "IT",
    },
    audience: {
      "@type": "Audience",
      audienceType: audience,
    },
    provider: {
      "@type": "Organization",
      "@id": "https://blackbullslab.it/#organization",
      name: "Black Bulls Lab",
      url: "https://blackbullslab.it",
    },
    ...(typeof price === "number"
      ? {
          offers: {
            "@type": "Offer",
            price: price.toString(),
            priceCurrency: "EUR",
            availability: "https://schema.org/InStock",
            url,
          },
        }
      : {}),
  };
}
