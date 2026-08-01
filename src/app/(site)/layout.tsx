import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryBasket from "@/components/InquiryBasket";
import RFQButton from "@/components/RFQButton";
import VisitorTracker from "@/components/VisitorTracker";
import { getSettings, getCategories, getFallbackSettings } from "@/lib/db";
import type { SiteSettings, Category } from "@/types";

export const dynamic = 'force-dynamic';

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  let settings: SiteSettings = getFallbackSettings();
  let categories: Category[] = [];
  try {
    settings = await getSettings();
    categories = await getCategories();
  } catch {}

  const siteName = settings.siteName || "Eagle EV";
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteName,
    description: "Premium electric vehicle manufacturer specializing in golf carts, utility trucks, and shuttle buses.",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://eagle-ev.com",
    contactPoint: {
      "@type": "ContactPoint",
      telephone: settings.phone,
      contactType: "sales",
      email: settings.email,
    },
    sameAs: [settings.facebook, settings.linkedin].filter(Boolean),
    knowsAbout: ["Electric Golf Carts", "Utility Vehicles", "Shuttle Buses", "Electric Vehicles"],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Header settings={settings} categories={categories} />
      <main className="flex-1">{children}</main>
      <Footer settings={settings} categories={categories} />
      <InquiryBasket />
      <RFQButton />
      <VisitorTracker />
    </>
  );
}
