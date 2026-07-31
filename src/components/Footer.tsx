import Link from 'next/link';
import type { SiteSettings, Category } from '@/types';

export default function Footer({ settings, categories }: { settings: SiteSettings; categories: Category[] }) {
  const categoryNames = categories.map((c) => c.name);
  const siteName = settings.siteName || 'Eagle EV';
  const nameWords = siteName.split(' ');
  const lastName = nameWords.pop() || 'EV';
  const firstName = nameWords.join(' ');

  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <span className="text-xl font-bold">{firstName}{firstName && ' '}<span className="text-emerald-400">{lastName}</span></span>
            </div>
            <p className="text-slate-400 text-sm leading-relaxed">A leading manufacturer of electric vehicles since 2000. ISO9001 &amp; CE certified, exporting to over 100 countries worldwide.</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 mb-4">Products</h3>
            <ul className="space-y-2">
              {categoryNames.map((item) => (
                <li key={item}><Link href={`/products?category=${encodeURIComponent(item)}`} className="text-sm text-slate-400 hover:text-emerald-300 transition-colors">{item}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {[{ label: 'About Us', href: '/about' }, { label: 'Quality Control', href: '/about' }, { label: 'News', href: '/news' }, { label: 'Contact Us', href: '/contact' }, { label: 'Request Quote', href: '/products' }].map((item) => (
                <li key={item.label}><Link href={item.href} className="text-sm text-slate-400 hover:text-emerald-300 transition-colors">{item.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-emerald-400 mb-4">Contact</h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2"><svg className="w-4 h-4 mt-0.5 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>{settings.address}</li>
              <li className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>{settings.email}</li>
              <li className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>{settings.phone}</li>
            </ul>
          </div>
        </div>
      </div>
      <div className="border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-slate-500">&copy; {new Date().getFullYear()} {siteName}. All rights reserved.</p>
          <div className="flex items-center gap-4 flex-wrap justify-center">
            <span className="flex items-center gap-1.5 text-xs text-emerald-400 font-medium"><svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>Worldwide Delivery</span>
            <span className="text-xs text-slate-500">ISO9001 Certified</span>
            <span className="text-xs text-slate-500">CE Certified</span>
            <span className="text-xs text-slate-500">EEC Approved</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
