import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import ServicesHero from "@/components/sections/services/ServicesHero";
import ServicesList from "@/components/sections/services/ServicesList";
import Process from "@/components/sections/services/Process";
import ServicesCTA from "@/components/sections/services/ServicesCTA";
import LandlordYieldCalculator from "@/components/forms/LandlordYieldCalculator";
import { BreadcrumbSchema, ServiceListSchema } from "@/components/layout/StructuredData";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const pageUrl = `${siteConfig.url}/${locale}/services`;
  const desc = "Property management, leasing, valuation and facilities management services across Nairobi, Kiambu, Murang'a, Kajiado and surrounding counties by Chabrin Agencies.";
  return {
    title: "Our Services",
    description: desc,
    alternates: {
      canonical: pageUrl,
      languages: { en: `${siteConfig.url}/en/services`, sw: `${siteConfig.url}/sw/services` },
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: "Our Services | Chabrin Agencies Limited",
      description: desc,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Chabrin Agencies Services" }],
    },
    twitter: { card: "summary_large_image", title: "Our Services | Chabrin Agencies Limited", description: desc },
  };
}

export default async function ServicesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home",         url: `${siteConfig.url}/${locale}` },
        { name: "Our Services", url: `${siteConfig.url}/${locale}/services` },
      ]} />
      <ServiceListSchema />
      <ServicesHero />
      <ServicesList />
      <Process />
      <LandlordYieldCalculator />
      <ServicesCTA />
    </>
  );
}
