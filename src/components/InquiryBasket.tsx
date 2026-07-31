'use client';

import { useRouter } from 'next/navigation';
import { useInquiryStore } from '@/store/useInquiryStore';

export default function InquiryBasket() {
  const router = useRouter();
  const { items, isDrawerOpen, closeDrawer, removeItem, updateQuantity, clearAll } = useInquiryStore();

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);

  const goToCheckout = () => {
    closeDrawer();
    router.push('/checkout');
  };

  return (
    <>
      {isDrawerOpen && <div className="fixed inset-0 bg-black/50 z-[60]" onClick={closeDrawer} />}
      <div className={`fixed top-0 right-0 h-full w-full max-w-md bg-white shadow-2xl z-[70] transform transition-transform duration-300 ${isDrawerOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200">
            <h2 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
              <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
              Quote Basket ({totalItems})
            </h2>
            <button onClick={closeDrawer} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors">
              <svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-6 py-4">
            {items.length === 0 ? (
              <div className="text-center py-12">
                <svg className="w-16 h-16 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
                <p className="text-slate-500 text-sm">Your quote basket is empty</p>
                <p className="text-slate-400 text-xs mt-1">Add products to request a bulk quote</p>
              </div>
            ) : (
              <div className="space-y-3"> {items.map((item) => (
                <div key={item.productId} className="flex items-center gap-3 bg-slate-50 rounded-lg p-3">
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-800 truncate">{item.name}</p>
                    <p className="text-xs text-slate-500 font-mono">Model: {item.model}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-slate-100 transition-colors text-sm">-</button>
                    <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-slate-100 transition-colors text-sm">+</button>
                  </div>
                  <button onClick={() => removeItem(item.productId)} className="p-1 text-slate-400 hover:text-red-500 transition-colors">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              ))} </div>
            )}
          </div>

          {items.length > 0 && (
            <div className="border-t border-slate-200 px-6 py-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-medium text-slate-700">Total quantity</span>
                <span className="text-lg font-bold text-slate-800">{totalItems}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={goToCheckout} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">
                  Proceed to Checkout
                </button>
                <button type="button" onClick={clearAll} className="px-4 text-sm text-slate-500 hover:text-red-500 transition-colors">Clear All</button>
              </div>
              <p className="text-[11px] text-slate-400 mt-2 text-center">You'll provide contact, shipping, and payment details on the next step.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
