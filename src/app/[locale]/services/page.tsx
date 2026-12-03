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
  return {
    title: "Our Services",
    description: "Property management, leasing, valuation and facilities management services across Nairobi, Kiambu, Murang'a, Kajiado and surrounding counties by Chabrin Agencies.",
    alternates: {
      canonical: `${siteConfig.url}/${locale}/services`,
      languages: { en: `${siteConfig.url}/en/services`, sw: `${siteConfig.url}/sw/services` },
    },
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
