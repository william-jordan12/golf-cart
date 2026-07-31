'use client';

import { useEffect, useState } from 'react';

const STORAGE_KEY = 'eagle-cookie-consent';

export default function CookieConsent() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const stored = window.localStorage.getItem(STORAGE_KEY);
      if (!stored) {
        const timer = setTimeout(() => setVisible(true), 1200);
        return () => clearTimeout(timer);
      }
    } catch {}
  }, []);

  const decide = (value: 'accepted' | 'declined') => {
    try {
      window.localStorage.setItem(STORAGE_KEY, value);
    } catch {}
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-[90] bg-slate-900/95 text-white backdrop-blur border-t border-slate-700">
      <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col md:flex-row items-center gap-4 justify-between">
        <div className="flex items-start gap-3 flex-1">
          <svg className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 24 24"><path d="M13 3a9 9 0 109 9h-9V3zM13 11h8a9 9 0 01-8 8v-8z" /></svg>
          <p className="text-xs md:text-sm text-slate-300 leading-relaxed">
            We use cookies to improve your browsing experience, analyze site traffic, and personalize content. By clicking &ldquo;Accept All&rdquo; you consent to our use of cookies.
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button onClick={() => decide('declined')} className="text-xs md:text-sm text-slate-300 hover:text-white px-3 py-2 rounded-lg border border-slate-600 hover:border-slate-400 transition-colors">Decline</button>
          <button onClick={() => decide('accepted')} className="text-xs md:text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-2 rounded-lg font-medium transition-colors">Accept All</button>
        </div>
      </div>
    </div>
  );
}
