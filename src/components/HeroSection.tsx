'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export interface HeroSlide {
  src: string;
  alt: string;
}

const DEFAULT_SLIDES: HeroSlide[] = [
  { src: 'https://static.wixstatic.com/media/9869a6_2289bc3d5953474aa8e13b8e44f011ac~mv2.jpg', alt: '2026 Club Car Lifted Onward' },
  { src: 'https://static.wixstatic.com/media/0d1036_3e425cbf5f7c4ddeb8cbfac985569a12~mv2.jpg', alt: 'Bintelli Nexus' },
  { src: 'https://static.wixstatic.com/media/9869a6_eccb5f085fe44433bdc5e5a1f9b1be3b~mv2.jpg', alt: 'Star EV Capella LSV' },
  { src: 'https://static.wixstatic.com/media/9869a6_278456e7d8954681855b341c34d5a894~mv2.jpg', alt: 'Star EV Sirius 6 Passenger' },
];

const AUTOPLAY_MS = 6000;

export default function HeroSection({ slides = DEFAULT_SLIDES }: { slides?: HeroSlide[] }) {
  const list = slides.length > 0 ? slides : DEFAULT_SLIDES;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = list.length;

  const goTo = useCallback((index: number) => setCurrent(((index % count) + count) % count), [count]);
  const next = useCallback(() => setCurrent((c) => (c + 1) % count), [count]);
  const prev = useCallback(() => setCurrent((c) => (c - 1 + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [next, paused]);

  return (
    <section
      className="relative bg-slate-900 overflow-hidden pt-28 pb-16 md:pt-36 md:pb-24"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="absolute inset-0">
        <div
          className="flex h-full w-full transition-transform duration-1000 ease-in-out"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {list.map((slide, i) => (
            <div key={slide.src} className="relative h-full w-full shrink-0 overflow-hidden">
              <Image
                src={slide.src}
                alt={slide.alt}
                fill
                sizes="100vw"
                priority={i === 0}
                className={`object-cover ${i === current ? 'scale-105' : 'scale-100'} transition-transform duration-[6000ms] ease-out`}
              />
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/95 via-slate-900/80 to-emerald-900/60" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(16,185,129,0.15),transparent_50%)]" />
      </div>

      {count > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous slide"
            className="hidden md:flex absolute left-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-black/40 hover:bg-emerald-600 text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg>
          </button>
          <button
            onClick={next}
            aria-label="Next slide"
            className="hidden md:flex absolute right-4 top-1/2 -translate-y-1/2 z-20 w-11 h-11 items-center justify-center rounded-full bg-black/40 hover:bg-emerald-600 text-white transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
          </button>
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {list.map((slide, i) => (
              <button
                key={slide.src}
                onClick={() => goTo(i)}
                aria-label={`Go to slide ${i + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${i === current ? 'w-8 bg-emerald-400' : 'w-2 bg-white/50 hover:bg-white/80'}`}
              />
            ))}
          </div>
        </>
      )}

      <div className="relative max-w-7xl mx-auto px-4">
        <div className="max-w-3xl">
          <div className="flex items-center gap-2 mb-4">
            <span className="text-xs font-medium bg-emerald-600/20 text-emerald-300 px-3 py-1 rounded-full border border-emerald-600/30">ISO9001 &amp; CE Certified</span>
            <span className="text-xs font-medium bg-blue-600/20 text-blue-300 px-3 py-1 rounded-full border border-blue-600/30">25+ Years Experience</span>
          </div>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight drop-shadow-lg">
            Premium Electric Vehicles
            <span className="block text-emerald-400 mt-2">for Global Industries</span>
          </h1>
          <p className="mt-4 text-lg text-slate-200 max-w-xl leading-relaxed drop-shadow-md">
            A leading B2B manufacturer of electric golf carts, utility trucks, shuttle buses, and custom EV solutions. Exporting to 100+ countries with full OEM/ODM capabilities.
          </p>
          <div className="flex flex-wrap gap-3 mt-8">
            <Link href="/products" className="bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 hover:shadow-lg hover:shadow-emerald-600/25">Explore Products</Link>
            <Link href="/contact" className="bg-white/10 hover:bg-white/20 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 border border-white/20 backdrop-blur-sm">Contact Sales</Link>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 mt-10 text-sm text-slate-300">
            <div className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Lithium &amp; Lead-Acid Options</div>
            <div className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>AC Motor Technology</div>
            <div className="flex items-center gap-2"><svg className="w-4 h-4 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Full Customization</div>
          </div>
        </div>
      </div>
    </section>
  );
}
