import HeroSection from "@/components/HeroSection";
import WhyChooseUs from "@/components/WhyChooseUs";
import Link from "next/link";
import { getProducts, getCategories } from "@/lib/db";

const CATEGORY_ICONS = ["🚗", "🚚", "🚌", "🚙", "🚐"];

function categoryIcon(name: string): string {
  const n = name.toLowerCase();
  if (n.includes("golf")) return "🚗";
  if (n.includes("utility") || n.includes("cargo")) return "🚚";
  if (n.includes("sightseeing") || n.includes("shuttle")) return "🚌";
  if (n.includes("off-road") || n.includes("patrol") || n.includes("security")) return "🚙";
  return "🚐";
}

export default async function HomePage() {
  const [products, categories] = await Promise.all([getProducts(), getCategories()]);
  const featuredProducts = products.slice(0, 4);
  const categoryCards = categories.slice(0, 4).map((cat, idx) => ({
    name: cat.name,
    desc: `Explore our ${cat.name.toLowerCase()} range`,
    icon: categoryIcon(cat.name) || CATEGORY_ICONS[idx % CATEGORY_ICONS.length],
  }));

  return (
    <>
      <HeroSection />

      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-bold text-slate-800">Our Product Range</h2>
            <p className="text-slate-500 mt-2 max-w-2xl mx-auto">Comprehensive electric vehicle solutions for every industry and application</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {categoryCards.map((cat) => (
              <Link key={cat.name} href={`/products?category=${encodeURIComponent(cat.name)}`}
                className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group">
                <div className="w-12 h-12 bg-emerald-50 rounded-lg flex items-center justify-center text-2xl mb-3 group-hover:bg-emerald-600 group-hover:text-white transition-colors">{cat.icon}</div>
                <h3 className="text-base font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors">{cat.name}</h3>
                <p className="text-sm text-slate-500 mt-1">{cat.desc}</p>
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
                <div className="h-44 bg-slate-100 flex items-center justify-center text-6xl text-slate-300 group-hover:scale-105 transition-transform duration-500">{'\u{1F697}'}</div>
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
