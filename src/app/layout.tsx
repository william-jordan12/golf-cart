import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import InquiryBasket from "@/components/InquiryBasket";
import RFQButton from "@/components/RFQButton";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Eagle EV | Premium Electric Vehicle Manufacturer - Golf Carts, Utility Trucks & Shuttle Buses",
  description: "China's leading B2B manufacturer of electric golf carts, utility trucks, sightseeing shuttles, and custom EV solutions. ISO9001 & CE certified. Exporting to 100+ countries since 2000.",
  keywords: ["electric golf cart", "EV manufacturer", "utility truck", "shuttle bus", "electric vehicle", "golf cart supplier", "B2B EV"],
  openGraph: { title: "Eagle EV | Premium Electric Vehicle Manufacturer", description: "China's leading B2B manufacturer of electric golf carts, utility trucks, sightseeing shuttles, and custom EV solutions.", type: "website", locale: "en_US" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Eagle EV",
  description: "Premium electric vehicle manufacturer specializing in golf carts, utility trucks, and shuttle buses.",
  url: "https://eagle-ev.com",
  logo: "https://eagle-ev.com/logo.png",
  address: { "@type": "PostalAddress", addressLocality: "Suzhou", addressRegion: "Jiangsu", addressCountry: "CN" },
  contactPoint: { "@type": "ContactPoint", telephone: "+86-123-456-7890", contactType: "sales", email: "sales@eagle-ev.com" },
  sameAs: ["https://facebook.com/eagleev", "https://linkedin.com/company/eagleev"],
  knowsAbout: ["Electric Golf Carts", "Utility Vehicles", "Shuttle Buses", "Electric Vehicles"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body className="min-h-full flex flex-col bg-slate-50">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <InquiryBasket />
        <RFQButton />
      </body>
    </html>
  );
}
