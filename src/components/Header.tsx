'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useInquiryStore } from '@/store/useInquiryStore';
import type { SiteSettings, Category } from '@/types';

export default function Header({ settings, categories }: { settings: SiteSettings; categories: Category[] }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [productsDropdown, setProductsDropdown] = useState(false);
  const itemCount = useInquiryStore((s) => s.itemCount());
  const openDrawer = useInquiryStore((s) => s.openDrawer);

  const categoryNames = categories.map((c) => c.name);

  const navItems = [
    { label: 'Home', href: '/' },
    { label: 'Products', href: '/products', dropdown: categoryNames },
    { label: 'Custom Solutions', href: '/products' },
    { label: 'About Us', href: '/about' },
    { label: 'Quality Control', href: '/about' },
    { label: 'News', href: '/news' },
    { label: 'Contact Us', href: '/contact' },
  ];

  const nameWords = (settings.siteName || 'Eagle EV').split(' ');
  const lastName = nameWords.pop() || 'EV';
  const firstName = nameWords.join(' ');

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-10 h-10 bg-emerald-600 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
            </div>
            <span className="text-xl font-bold text-slate-800">{firstName}{firstName && ' '}<span className="text-emerald-600">{lastName}</span></span>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => (
              <div key={item.label} className="relative" onMouseEnter={() => item.dropdown && setProductsDropdown(true)} onMouseLeave={() => item.dropdown && setProductsDropdown(false)}>
                <Link href={item.href} className="px-3 py-2 text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors rounded-md hover:bg-emerald-50 flex items-center gap-1">
                  {item.label}
                  {item.dropdown && <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>}
                </Link>
                {item.dropdown && productsDropdown && (
                  <div className="absolute top-full left-0 mt-0 bg-white rounded-lg shadow-xl border min-w-[240px] z-50 py-2">
                    {item.dropdown.map((sub) => (
                      <Link key={sub} href={`/products?category=${encodeURIComponent(sub)}`} className="block px-4 py-2 text-sm text-slate-700 hover:bg-emerald-50 hover:text-emerald-700 transition-colors">{sub}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <button onClick={openDrawer} className="relative p-2 text-slate-700 hover:text-emerald-600 transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
              {itemCount > 0 && <span className="absolute -top-1 -right-1 bg-emerald-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium">{itemCount}</span>}
            </button>
            <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden p-2 text-slate-700">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /> : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden bg-white border-t shadow-lg">
          <div className="px-4 py-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.label}>
                <Link href={item.href} onClick={() => setMobileOpen(false)} className="block px-3 py-2 text-sm font-medium text-slate-700 hover:bg-emerald-50 hover:text-emerald-600 rounded-md transition-colors">{item.label}</Link>
                {item.dropdown && (
                  <div className="ml-4 space-y-1 pb-1">
                    {item.dropdown.map((sub) => (
                      <Link key={sub} href={`/products?category=${encodeURIComponent(sub)}`} onClick={() => setMobileOpen(false)} className="block px-3 py-1.5 text-xs text-slate-600 hover:bg-emerald-50 hover:text-emerald-600 rounded transition-colors">{sub}</Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
