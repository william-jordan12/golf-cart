import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { getSettings, getFallbackSettings } from "@/lib/db";
import type { SiteSettings } from "@/types";
import CookieConsent from "@/components/CookieConsent";
import FaqChatbot from "@/components/FaqChatbot";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export async function generateMetadata(): Promise<Metadata> {
  let settings: SiteSettings = getFallbackSettings();
  try {
    settings = await getSettings();
  } catch {}

  const siteName = settings.siteName || "Eagle EV";
  const title = `${siteName} | Premium Electric Vehicle Manufacturer - Golf Carts, Utility Trucks & Shuttle Buses`;
  const description =
    "A leading B2B manufacturer of electric golf carts, utility trucks, sightseeing shuttles, and custom EV solutions. ISO9001 & CE certified. Exporting to 100+ countries since 2000.";
  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://golf-cart.vercel.app"),
    title,
    description,
    keywords: ["electric golf cart", "EV manufacturer", "utility truck", "shuttle bus", "electric vehicle", "golf cart supplier", "B2B EV"],
    openGraph: { title, description, type: "website", locale: "en_US", siteName },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-slate-50">
        {children}
        <CookieConsent />
        <FaqChatbot />
      </body>
    </html>
  );
}
