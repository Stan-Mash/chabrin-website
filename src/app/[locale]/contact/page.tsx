import { setRequestLocale } from "next-intl/server";
import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { BreadcrumbSchema } from "@/components/layout/StructuredData";
import ContactHero from "@/components/sections/contact/ContactHero";
import ContactForm from "@/components/sections/contact/ContactForm";
import ContactInfo from "@/components/sections/contact/ContactInfo";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const pageUrl = `${siteConfig.url}/${locale}/contact`;
  const desc = "Get in touch with Chabrin Agencies. Send an enquiry, request a property management consultation, or ask about available properties across Kenya.";
  return {
    title: "Contact Us",
    description: desc,
    alternates: {
      canonical: pageUrl,
      languages: { en: `${siteConfig.url}/en/contact`, sw: `${siteConfig.url}/sw/contact` },
    },
    openGraph: {
      type: "website",
      url: pageUrl,
      title: "Contact Us | Chabrin Agencies Limited",
      description: desc,
      images: [{ url: siteConfig.ogImage, width: 1200, height: 630, alt: "Contact Chabrin Agencies" }],
    },
    twitter: { card: "summary_large_image", title: "Contact Us | Chabrin Agencies Limited", description: desc },
  };
}

export default async function ContactPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <>
      <BreadcrumbSchema items={[
        { name: "Home",       url: `${siteConfig.url}/${locale}` },
        { name: "Contact Us", url: `${siteConfig.url}/${locale}/contact` },
      ]} />
      <ContactHero />
      <section className="py-16 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-12">
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
            <div className="lg:col-span-5">
              <ContactInfo />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
