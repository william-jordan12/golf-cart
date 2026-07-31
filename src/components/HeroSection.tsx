import Link from 'next/link';

export default function HeroSection() {
  return (
    <section className="relative bg-slate-900 overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 opacity-90" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.15),transparent_50%)]" />
      <div className="relative max-w-7xl mx-auto px-4">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-medium bg-emerald-600/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-600/30">ISO9001 &amp; CE Certified</span>
            <span className="text-xs font-medium bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full border border-blue-600/30">25+ Years Experience</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            Premium Electric Vehicles
            <span className="block text-emerald-400 mt-2">for Global Industries</span>
          </h1>
          <p className="mt-4 text-lg text-slate-300 max-w-xl leading-relaxed">
            China&apos;s leading B2B manufacturer of electric golf carts, utility trucks, shuttle buses, and custom EV solutions. Exporting to 100+ countries with full OEM/ODM capabilities.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/products" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-emerald-600/25">Explore Products</Link>
            <Link href="/contact" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 border border-white/20">Contact Sales</Link>
          </div>
          <div className="flex items-center gap-6 mt-10 text-sm text-slate-400">
            <div className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Lithium &amp; Lead-Acid Options</div>
            <div className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>AC Motor Technology</div>
            <div className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Full Customization</div>
          </div>
        </div>
      </div>
    </section>
  );
}
