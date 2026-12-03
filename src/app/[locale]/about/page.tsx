import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import AboutHero from "@/components/sections/about/AboutHero";
import Mission from "@/components/sections/about/Mission";
import Timeline from "@/components/sections/about/Timeline";
import Accreditations from "@/components/sections/about/Accreditations";
import { BreadcrumbSchema } from "@/components/layout/StructuredData";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const pageUrl = `${siteConfig.url}/${locale}/about`;
  const desc = "Over 30 years of trusted property management across Nairobi, Kiambu, Murang'a, Kajiado, Machakos, and beyond. Learn about Chabrin Agencies.";
  return {
    title: "About Us",
    description: desc,
    alternates: {
      canonical: pageUrl,
      languages: { en: `${siteConfig.url}/en/about`, sw: `${siteConfig.url}/sw/about` },
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: "About Us | Chabrin Agencies Limited",
      description: desc,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "About Chabrin Agencies" }],
    },
    twitter: { card: "summary_large_image", title: "About Us | Chabrin Agencies Limited", description: desc },
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home",     url: `${siteConfig.url}/${locale}` },
        { name: "About Us", url: `${siteConfig.url}/${locale}/about` },
      ]} />
      <AboutHero />
      <Mission />
      <Timeline />
      <Accreditations />
    </>
  );
}
