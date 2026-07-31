'use client';

import { useState } from 'react';
import Image from 'next/image';
import { useInquiryStore } from '@/store/useInquiryStore';

function formatPrice(price: string): string {
  const clean = price.replace(/[^0-9.]/g, '');
  const num = Number(clean);
  if (!price || !Number.isFinite(num) || num <= 0) return '';
  return `$${num.toLocaleString('en-US', { maximumFractionDigits: 0 })}`;
}

export default function ProductModal({ product, onClose }: { product: any; onClose: () => void }) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.customization.colors[0]);
  const [enclosed, setEnclosed] = useState(product.customization.enclosed);
  const [solarRoof, setSolarRoof] = useState(product.customization.solarRoof);
  const [showQuoteForm, setShowQuoteForm] = useState(false);
  const [quoteSubmitted, setQuoteSubmitted] = useState(false);
  const addItem = useInquiryStore((s) => s.addItem);
  const openDrawer = useInquiryStore((s) => s.openDrawer);
  const [quoteForm, setQuoteForm] = useState({ name: '', company: '', country: '', email: '', quantity: 1, requirements: '' });

  const handleAddToBasket = () => { addItem({ productId: product.id, model: product.model, name: product.name, quantity: 1 }); openDrawer(); onClose(); };
  const handleQuoteSubmit = (e: React.FormEvent) => { e.preventDefault(); setQuoteSubmitted(true); };
  const allImages = product.images.length > 0 ? product.images : [product.image];
  const specLabels: Record<string, string> = { dimensions: 'Dimensions', loadCapacity: 'Load Capacity', motorPower: 'Motor', controller: 'Controller', brakingSystem: 'Braking System', range: 'Range', batteryCapacity: 'Battery Capacity', batteryType: 'Battery Type', maxSpeed: 'Max Speed', passengerCapacity: 'Passenger Capacity', chargingTime: 'Charging Time' };

  return (
    <>
      <div className="fixed inset-0 bg-black/60 z-[80]" onClick={onClose} />
      <div className="fixed inset-0 z-[90] flex items-center justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
          <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 sticky top-0 bg-white z-10 rounded-t-2xl">
            <div>
              <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{product.category}</span>
              <h2 className="text-lg font-semibold text-slate-800 mt-1">{product.name}</h2>
              <p className="text-xs text-slate-500 font-mono">Model: {product.model}</p>
              {formatPrice(product.price) && <p className="text-2xl font-bold text-emerald-700 mt-1">{formatPrice(product.price)}</p>}
            </div>
            <button onClick={onClose} className="p-1.5 hover:bg-slate-100 rounded-lg transition-colors"><svg className="w-5 h-5 text-slate-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
          </div>

          <div className="p-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <div className="relative h-72 bg-slate-100 rounded-xl overflow-hidden mb-3">
                  <Image src={allImages[selectedImage]} alt={product.name} fill className="object-cover" onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }} />
                </div>
                {allImages.length > 1 && (
                  <div className="flex gap-2">
                    {allImages.map((img: string, idx: number) => (
                      <button key={idx} onClick={() => setSelectedImage(idx)} className={`w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${selectedImage === idx ? 'border-emerald-500' : 'border-slate-200 hover:border-slate-300'}`}>
                        <Image src={img} alt={`View ${idx + 1}`} width={64} height={64} className="object-cover w-full h-full" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <p className="text-sm text-slate-600 leading-relaxed">{product.description}</p>
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-slate-800 mb-2">Key Features</h3>
                  <div className="flex flex-wrap gap-1.5">{product.features.map((f: string) => (<span key={f} className="text-xs bg-emerald-50 text-emerald-700 px-2 py-1 rounded font-medium">{f}</span>))}</div>
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-semibold text-slate-800 mb-2">Certifications</h3>
                  <div className="flex gap-2">{product.certifications.map((c: string) => (<span key={c} className="text-xs bg-blue-50 text-blue-700 px-2 py-1 rounded font-medium">{c}</span>))}</div>
                </div>
                <div className="flex items-center gap-3 mt-6">
                  <button onClick={handleAddToBasket} className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">Add to Quote Basket</button>
                  <button onClick={() => setShowQuoteForm(!showQuoteForm)} className="flex-1 border border-emerald-600 text-emerald-600 hover:bg-emerald-50 text-sm font-medium py-2.5 rounded-lg transition-colors">{showQuoteForm ? 'Hide Quote Form' : 'Request Wholesale Quote'}</button>
                </div>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-base font-semibold text-slate-800 mb-3">Technical Specifications</h3>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <tbody>
                    {Object.entries(product.specs).map(([key, value]) => (
                      <tr key={key} className="border-b border-slate-100"><td className="py-2.5 pr-4 text-slate-500 font-medium w-48">{specLabels[key] || key}</td><td className="py-2.5 text-slate-800">{value as string}</td></tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="mt-8">
              <h3 className="text-base font-semibold text-slate-800 mb-3">Customization Options</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <div>
                  <label className="text-xs font-medium text-slate-500 block mb-1.5">Color</label>
                  <div className="flex flex-wrap gap-1.5">{product.customization.colors.map((color: string) => (
                    <button key={color} onClick={() => setSelectedColor(color)} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${selectedColor === color ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-400'}`}>{color}</button>
                  ))}</div>
                </div>
                {product.customization.enclosed && (
                  <div>
                    <label className="text-xs font-medium text-slate-500 block mb-1.5">Body Style</label>
                    <button onClick={() => setEnclosed(!enclosed)} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${enclosed ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-400'}`}>{enclosed ? 'Enclosed' : 'Open'}</button>
                  </div>
                )}
                {product.customization.solarRoof && (
                  <div>
                    <label className="text-xs font-medium text-slate-500 block mb-1.5">Roof Option</label>
                    <button onClick={() => setSolarRoof(!solarRoof)} className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${solarRoof ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-700 border-slate-300 hover:border-emerald-400'}`}>{solarRoof ? 'Solar Panel Roof' : 'Standard Roof'}</button>
                  </div>
                )}
                {product.customization.cargoBox && (
                  <div>
                    <label className="text-xs font-medium text-slate-500 block mb-1.5">Cargo Box</label>
                    <button className="text-xs px-3 py-1.5 rounded-lg border border-slate-300 text-slate-700 bg-white hover:border-emerald-400 transition-colors">Available</button>
                  </div>
                )}
              </div>
            </div>

            {showQuoteForm && !quoteSubmitted && (
              <div className="mt-8 bg-slate-50 rounded-xl p-6">
                <h3 className="text-base font-semibold text-slate-800 mb-4">Request Wholesale Quote</h3>
                <form onSubmit={handleQuoteSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input type="text" placeholder="Name *" required value={quoteForm.name} onChange={(e) => setQuoteForm({ ...quoteForm, name: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                  <input type="text" placeholder="Company *" required value={quoteForm.company} onChange={(e) => setQuoteForm({ ...quoteForm, company: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                  <input type="text" placeholder="Country *" required value={quoteForm.country} onChange={(e) => setQuoteForm({ ...quoteForm, country: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                  <input type="email" placeholder="Email *" required value={quoteForm.email} onChange={(e) => setQuoteForm({ ...quoteForm, email: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" />
                  <div><label className="text-xs font-medium text-slate-500 block mb-1">Order Quantity</label><input type="number" min={1} value={quoteForm.quantity} onChange={(e) => setQuoteForm({ ...quoteForm, quantity: parseInt(e.target.value) || 1 })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400" /></div>
                  <div className="sm:col-span-2"><textarea placeholder="Custom Requirements (optional)" rows={3} value={quoteForm.requirements} onChange={(e) => setQuoteForm({ ...quoteForm, requirements: e.target.value })} className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 resize-none" /></div>
                  <div className="sm:col-span-2"><button type="submit" className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">Submit Quote Request</button></div>
                </form>
              </div>
            )}
            {quoteSubmitted && (
              <div className="mt-8 bg-emerald-50 rounded-xl p-6 text-center">
                <svg className="w-12 h-12 mx-auto text-emerald-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                <p className="text-base font-medium text-slate-800">Quote Request Submitted!</p>
                <p className="text-sm text-slate-600 mt-1">Our sales team will respond within 24 hours with a customized quote for {product.model}.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
