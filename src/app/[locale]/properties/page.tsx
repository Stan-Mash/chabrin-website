import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { getPublishedListings } from "@/db/queries/listings";
import { listingRowToSearchListing } from "@/lib/listing-transform";
import { BreadcrumbSchema } from "@/components/layout/StructuredData";
import PropertiesHero from "@/components/sections/properties/PropertiesHero";
import SearchInterface from "@/components/sections/properties/SearchInterface";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const pageUrl = `${siteConfig.url}/${locale}/properties`;
  const desc =
    "Browse available residential and commercial properties managed by Chabrin Agencies across Nairobi, Kiambu, Murang'a, Kajiado, Machakos and beyond. Filter by region, type, bedrooms and budget — with an interactive map.";
  return {
    title: "Search Properties",
    description: desc,
    alternates: {
      canonical: pageUrl,
      languages: { en: `${siteConfig.url}/en/properties`, sw: `${siteConfig.url}/sw/properties` },
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: "Search Properties | Chabrin Agencies Limited",
      description: desc,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Chabrin Agencies Properties" }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Search Properties | Chabrin Agencies Limited",
      description: desc,
    },
  };
}

export default async function PropertiesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);

  const rows = await getPublishedListings(undefined, undefined, 500, 0).catch(() => []);
  const initialListings = rows.map(listingRowToSearchListing);

  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home",       url: `${siteConfig.url}/${locale}` },
        { name: "Properties", url: `${siteConfig.url}/${locale}/properties` },
      ]} />
      <PropertiesHero />
      <SearchInterface initialListings={initialListings} />
    </>
  );
}
