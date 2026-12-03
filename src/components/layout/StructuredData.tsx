"use client";

import { siteConfig } from "@/config/site";

/**
 * Structured data (JSON-LD) components for SEO.
 * Helps search engines understand page content and display rich results.
 *
 * @see https://schema.org/
 * @see https://developers.google.com/search/docs/appearance/structured-data
 */

/**
 * Organization schema for homepage and global metadata.
 * Identifies Chabrin Agencies to search engines.
 */
export function OrganizationSchema() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "RealEstateAgent",
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo-wordmark.png`,
    image: `${siteConfig.url}${siteConfig.ogImage}`,
    telephone: siteConfig.contact.phone,
    email: siteConfig.contact.email,
    foundingDate: "1990",
    areaServed: [
      { "@type": "City", name: "Nairobi",   addressCountry: "KE" },
      { "@type": "City", name: "Kiambu",    addressCountry: "KE" },
      { "@type": "City", name: "Murang'a",  addressCountry: "KE" },
      { "@type": "City", name: "Kajiado",   addressCountry: "KE" },
      { "@type": "City", name: "Machakos",  addressCountry: "KE" },
    ],
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.contact.address,
      addressLocality: "Nairobi",
      addressRegion: "Nairobi",
      postalCode: "00620",
      addressCountry: "KE",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "17:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday"],
        opens: "09:00",
        closes: "13:00",
      },
    ],
    sameAs: [
      siteConfig.social.facebook,
      siteConfig.social.instagram,
      siteConfig.social.linkedin,
      siteConfig.social.twitter,
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "Customer Service",
      telephone: siteConfig.contact.phone,
      email: siteConfig.contact.email,
      language: ["en", "sw"],
    },
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Property listing schema for property detail pages.
 * Displays rich results in search with price, location, features.
 */
export function PropertySchema({
  reference,
  title,
  description,
  price,
  bedrooms,
  bathrooms,
  sizeM2,
  zone,
  area,
  image,
  updatedAt,
}: {
  reference: string;
  title: string;
  description: string;
  price: number;
  deposit: number;
  bedrooms?: number | null;
  bathrooms?: number | null;
  sizeM2?: number | null;
  zone: string;
  area: string;
  image?: string;
  updatedAt: string;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Apartment",
    url: `${siteConfig.url}/en/properties/${reference}`,
    name: title,
    description,
    image: image || `${siteConfig.url}${siteConfig.ogImage}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: area,
      addressRegion: zone,
      addressCountry: "KE",
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "KES",
      price: price.toString(),
      availability: "https://schema.org/InStoreOnly",
    },
    numberOfRooms: bedrooms || 0,
    numberOfBedrooms: bedrooms || 0,
    numberOfBathroomsUnitText: bathrooms?.toString() || "1",
    floorSize: sizeM2
      ? {
          "@type": "QuantitativeValue",
          value: sizeM2.toString(),
          unitCode: "MTK",
        }
      : undefined,
    dateModified: updatedAt,
    potentialAction: {
      "@type": "ReserveAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${siteConfig.url}/en/contact?ref=${reference}`,
        actionPlatform: ["DesktopWebPlatform", "MobileWebPlatform"],
      },
      result: {
        "@type": "Reservation",
        name: "Property Inquiry",
      },
    },
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Breadcrumb schema for navigation hierarchy.
 * Shows breadcrumbs in search results and helps SEO.
 */
export function BreadcrumbSchema({
  items,
}: {
  items: Array<{ name: string; url: string }>;
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * FAQ schema for common questions.
 * Displays FAQ rich results in search.
 */
export function FAQSchema({
  faqs,
}: {
  faqs: Array<{ question: string; answer: string }>;
}) {
  const schema = {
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

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

/**
 * Service list schema for the Services page.
 * Adds semantic markup for each service offering.
 */
export function ServiceListSchema() {
  const base = siteConfig.url;
  const schema = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Property Services — Chabrin Agencies Limited",
    url: `${base}/en/services`,
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        item: {
          "@type": "Service",
          name: "Property Management",
          description:
            "End-to-end management of residential and commercial properties. Rent collection, tenant relations, and monthly financial reporting, managed directly by your dedicated property manager.",
          provider: { "@type": "RealEstateAgent", name: siteConfig.name, url: base },
          areaServed: { "@type": "City", name: "Nairobi", addressCountry: "KE" },
          url: `${base}/en/services#management`,
        },
      },
      {
        "@type": "ListItem",
        position: 2,
        item: {
          "@type": "Service",
          name: "Leasing & Letting",
          description:
            "Professional tenant sourcing, vetting, and placement. We handle lease preparation, digital signing, and handover documentation.",
          provider: { "@type": "RealEstateAgent", name: siteConfig.name, url: base },
          areaServed: { "@type": "City", name: "Nairobi", addressCountry: "KE" },
          url: `${base}/en/services#leasing`,
        },
      },
      {
        "@type": "ListItem",
        position: 3,
        item: {
          "@type": "Service",
          name: "Property Valuation",
          description:
            "Accurate market valuations for residential, commercial, and industrial properties across our coverage area, backed by current market data and deep local expertise.",
          provider: { "@type": "RealEstateAgent", name: siteConfig.name, url: base },
          areaServed: { "@type": "City", name: "Nairobi", addressCountry: "KE" },
          url: `${base}/en/services#valuation`,
        },
      },
      {
        "@type": "ListItem",
        position: 4,
        item: {
          "@type": "Service",
          name: "Digital Lease Management",
          description:
            "End-to-end digital lease signing and document management. Every lease is prepared, reviewed, and executed digitally with a complete audit trail and zero paperwork.",
          provider: { "@type": "RealEstateAgent", name: siteConfig.name, url: base },
          areaServed: { "@type": "City", name: "Nairobi", addressCountry: "KE" },
          url: `${base}/en/services#digital`,
        },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
