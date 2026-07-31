import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Testimonials from "@/components/Testimonials";
import FaqSection from "@/components/FaqSection";
import Image from "next/image";
import Link from "next/link";
import { getProducts, getCategories } from "@/lib/db";

const HERO_PRODUCT_IDS = [
  "2026-club-car-lifted-onward",
  "bintelli-nexus-1",
  "star-ev-capella-lsv",
  "star-ev-sirius-6-passenger",
  "club-car-4-passenger-facing-forward",
];

const CATEGORY_IMAGES: Record<string, string> = {
  "Electric Golf Carts": "https://static.wixstatic.com/media/9869a6_2289bc3d5953474aa8e13b8e44f011ac~mv2.jpg",
  "Sightseeing & Shuttle Buses": "https://static.wixstatic.com/media/9869a6_278456e7d8954681855b341c34d5a894~mv2.jpg",
  "Utility & Cargo Trucks": "https://static.wixstatic.com/media/0d1036_2c8fbe3d0aa94a489369515c406a21e6~mv2.jpg",
};

export default async function HomePage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const featuredProducts = products.slice(0, 4);

  const heroSlides = HERO_PRODUCT_IDS
    .map((id) => products.find((p) => p.id === id))
    .filter((p): p is NonNullable<typeof p> => Boolean(p && p.image))
    .map((p) => ({ src: p.image, alt: p.name }));

  const categoryCards = categories.slice(0, 4).map((cat) => {
    const preferred = products.find((p) => p.category === cat.name && p.image);
    return {
      name: cat.name,
      desc: `Explore our ${cat.name.toLowerCase()} range`,
      image: CATEGORY_IMAGES[cat.name] || preferred?.image || "",
    };
  });

  return (
    <>
      <HeroSection slides={heroSlides} />

      <section className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 py-6 grid grid-cols-1 sm:grid-cols-3 gap-5">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Worldwide Delivery</p>
              <p className="text-xs text-slate-500">We ship to 100+ countries worldwide</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" /></svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Custom OEM / ODM</p>
              <p className="text-xs text-slate-500">Fully tailored builds &amp; branding</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" /></svg>
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-800">Dedicated Support</p>
              <p className="text-xs text-slate-500">Responsive sales &amp; after-sales teams</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800">Our Product Range</h2>
            <p className="text-slate-500 mt-2 max-w-2xl mx-auto">Comprehensive electric vehicle solutions for every industry and application</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categoryCards.map((cat) => (
              <Link key={cat.name} href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:-translate-y-1 hover:border-emerald-200 transition-all duration-300 group flex flex-col">
                <div className="relative h-48 overflow-hidden bg-slate-100">
                  {cat.image ? (
                    <Image src={cat.image} alt={cat.name} fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                </div>
                <div className="p-5 flex flex-col flex-1">
                  <h3 className="text-base font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">{cat.name}</h3>
                  <p className="text-sm text-slate-500 mt-1 flex-1">{cat.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-emerald-600 group-hover:gap-2 transition-all">
                    View Range
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">Featured Products</h2>
              <p className="text-slate-500 mt-1">Popular electric vehicle models</p>
            </div>
            <Link href="/products" className="text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">View All Products &rarr;</Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <Link key={product.id} href={`/products?model=${product.id}`}
                className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group">
                <div className="relative h-44 bg-slate-100 overflow-hidden">
                  {product.image ? (
                    <Image src={product.image} alt={product.name} fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300" />
                  )}
                </div>
                <div className="p-4">
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{product.category}</span>
                  <h3 className="text-sm font-semibold text-slate-800 mt-1.5 group-hover:text-emerald-600 transition-colors">{product.name}</h3>
                  <p className="text-xs text-slate-500 font-mono mt-0.5">Model: {product.model}</p>
                  <div className="flex flex-wrap gap-1 mt-2">
                    <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{product.specs.batteryType}</span>
                    <span className="text-xs bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded">{product.specs.passengerCapacity} Seater</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <WhyChooseUs />

      <Testimonials />

      <FaqSection />

      <section className="py-16 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white">Ready to Start Your Fleet?</h2>
          <p className="text-emerald-100 mt-2 max-w-xl mx-auto">Contact our B2B sales team for wholesale pricing, custom OEM/ODM solutions, and bulk orders.</p>
          <div className="flex flex-wrap justify-center gap-3 mt-8">
            <Link href="/products" className="bg-white text-emerald-700 hover:bg-emerald-50 px-6 py-3 rounded-lg font-medium transition-colors">Browse Products</Link>
            <Link href="/contact" className="bg-emerald-700 text-white hover:bg-emerald-800 px-6 py-3 rounded-lg font-medium transition-colors border border-emerald-500">Contact Us</Link>
          </div>
        </div>
      </section>
    </>
  );
}
