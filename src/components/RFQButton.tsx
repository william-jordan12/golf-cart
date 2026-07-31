'use client';

import { useInquiryStore } from '@/store/useInquiryStore';

export default function RFQButton() {
  const openDrawer = useInquiryStore((s) => s.openDrawer);
  const itemCount = useInquiryStore((s) => s.itemCount());

  return (
    <button onClick={openDrawer} className="fixed bottom-6 right-6 z-50 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 flex items-center gap-2 px-4 py-3">
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
      <span className="text-sm font-medium hidden sm:inline">Request Quote</span>
      {itemCount > 0 && <span className="bg-white text-emerald-700 text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">{itemCount}</span>}
    </button>
  );
}
