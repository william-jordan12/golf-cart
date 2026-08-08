'use client';

import { useEffect } from 'react';

export default function TawkWidget() {
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if ((window as any).Tawk_API || document.getElementById('tawk-script')) return;

    const script = document.createElement('script');
    script.id = 'tawk-script';
    script.async = true;
    script.src = 'https://embed.tawk.to/6a776f9e8775771d44218ae0/default';
    script.charset = 'UTF-8';
    script.setAttribute('crossorigin', '*');
    document.body.appendChild(script);
  }, []);

  return null;
}
