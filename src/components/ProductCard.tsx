'use client';

import Image from 'next/image';
import { useState } from 'react';
import { useInquiryStore } from '@/store/useInquiryStore';

interface ProductCardProps {
  product: { id: string; model: string; name: string; category: string; price: string; shortDescription: string; image: string; specs: { batteryType: string; passengerCapacity: number; motorPower: string; maxSpeed: string }; features: string[] };
  onViewDetails: () => void;
  viewMode: 'grid' | 'list';
}

function formatPrice(price: string): string {
  const clean = price.replace(/[^0-9.]/g, '');
  const num = Number(clean);
  if (!price || !Number.isFinite(num) || num <= 0) return '';
  return `$${num.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export default function ProductCard({ product, onViewDetails, viewMode }: ProductCardProps) {
  const [imgError, setImgError] = useState(false);
  const addItem = useInquiryStore((s) => s.addItem);
  const openDrawer = useInquiryStore((s) => s.openDrawer);
  const priceLabel = formatPrice(product.price);

  const handleAddToBasket = () => { addItem({ productId: product.id, model: product.model, name: product.name, quantity: 1 }); openDrawer(); };

  if (viewMode === 'list') {
    return (
      <div className="flex gap-4 bg-white rounded-xl border border-slate-200 p-4 hover:shadow-lg hover:border-emerald-200 transition-all duration-300 group">
        <div className="w-48 h-36 shrink-0 bg-slate-100 rounded-lg overflow-hidden relative">
          {imgError ? (
            <div className="w-full h-full flex items-center justify-center text-slate-400"><svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
          ) : (
            <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-105 transition-transform duration-500" onError={() => setImgError(true)} />
          )}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{product.category}</span>
              <h3 className="text-base font-semibold text-slate-800 mt-1">{product.name}</h3>
              {priceLabel && <p className="text-lg font-bold text-emerald-700 mt-1">{priceLabel}</p>}
              <p className="text-xs text-slate-500 font-mono">Model: {product.model}</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 mt-2 line-clamp-2">{product.shortDescription}</p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">{product.specs.batteryType}</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">{product.specs.passengerCapacity} Seater</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">{product.specs.motorPower}</span>
            <span className="text-xs bg-slate-100 text-slate-700 px-2 py-0.5 rounded font-medium">Max {product.specs.maxSpeed}</span>
          </div>
          <div className="flex items-center gap-3 mt-3">
            <button onClick={onViewDetails} className="text-sm font-medium text-emerald-600 hover:text-emerald-700 hover:underline transition-colors">View Details &rarr;</button>
            <button onClick={handleAddToBasket} className="text-sm bg-emerald-600 hover:bg-emerald-700 text-white px-4 py-1.5 rounded-lg transition-colors">Add to Quote Basket</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl border border-slate-200 overflow-hidden hover:shadow-xl hover:border-emerald-200 transition-all duration-300 group flex flex-col">
      <div className="relative h-40 sm:h-52 bg-slate-100 overflow-hidden">
        {imgError ? (
          <div className="w-full h-full flex items-center justify-center text-slate-400"><svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg></div>
        ) : (
          <Image src={product.image} alt={product.name} fill className="object-cover group-hover:scale-110 transition-transform duration-500" onError={() => setImgError(true)} />
        )}
        <div className="absolute top-2 left-2"><span className="text-[10px] sm:text-xs font-medium text-emerald-600 bg-white/90 backdrop-blur px-1.5 sm:px-2 py-0.5 rounded shadow">{product.category}</span></div>
      </div>
      <div className="p-3 sm:p-5 flex flex-col flex-1">
        <div className="flex-1">
          <h3 className="text-sm sm:text-base font-semibold text-slate-800 group-hover:text-emerald-600 transition-colors leading-snug">{product.name}</h3>
          {priceLabel && <p className="text-base sm:text-lg font-bold text-emerald-700 mt-1">{priceLabel}</p>}
          <p className="text-[10px] sm:text-xs text-slate-500 font-mono mt-0.5 truncate">Model: {product.model}</p>
          <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 hidden sm:block">{product.shortDescription}</p>
          <div className="flex flex-wrap gap-1 mt-2">
            <span className="text-[10px] sm:text-xs bg-emerald-50 text-emerald-700 px-1.5 sm:px-2 py-0.5 rounded font-medium">{product.specs.batteryType}</span>
            <span className="text-[10px] sm:text-xs bg-blue-50 text-blue-700 px-1.5 sm:px-2 py-0.5 rounded font-medium">{product.specs.passengerCapacity} Seater</span>
            <span className="text-[10px] sm:text-xs bg-purple-50 text-purple-700 px-1.5 sm:px-2 py-0.5 rounded font-medium hidden sm:inline">{product.specs.motorPower}</span>
          </div>
        </div>
        <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-slate-100">
          <button onClick={onViewDetails} className="flex-1 text-[11px] sm:text-sm font-medium text-slate-700 border border-slate-300 hover:border-emerald-400 hover:text-emerald-600 px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors text-center">Details</button>
          <button onClick={handleAddToBasket} className="flex-1 text-[11px] sm:text-sm font-medium bg-emerald-600 hover:bg-emerald-700 text-white px-1.5 sm:px-3 py-1.5 sm:py-2 rounded-lg transition-colors text-center">Add to Basket</button>
        </div>
      </div>
    </div>
  );
}
