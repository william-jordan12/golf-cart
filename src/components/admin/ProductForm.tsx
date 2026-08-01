'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { productToForm } from '@/lib/product-form';
import ImageUploader from '@/components/admin/ImageUploader';
import type { Product, Category } from '@/types';

const inputClass = 'w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white';
const labelClass = 'block text-xs font-medium text-slate-600 mb-1';

export default function ProductForm({ product, categories }: { product?: Product | null; categories: Category[] }) {
  const router = useRouter();
  const isEdit = Boolean(product);
  const [form, setForm] = useState<Record<string, any>>(() => {
    const base = product ? productToForm(product) : {};
    return { ...base, image: product ? product.image : '', images: product ? product.images : [] };
  });
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const set = (key: string, value: any) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const url = isEdit ? `/api/admin/products/${product!.id}` : '/api/admin/products';
    const res = await fetch(url, {
      method: isEdit ? 'PUT' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      router.push('/admin/products');
      router.refresh();
    } else {
      const data = await res.json().catch(() => ({}));
      setError(data.error || 'Failed to save product');
      setSaving(false);
    }
  };

  const categoryNames = categories.map((c) => c.name);

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-slate-800">{isEdit ? `Edit ${product!.model}` : 'Add New Product'}</h1>
        <div className="flex gap-2">
          <button type="button" onClick={() => router.push('/admin/products')} className="text-sm font-medium text-slate-600 hover:text-slate-800 px-4 py-2 rounded-lg transition-colors">Cancel</button>
          <button type="submit" disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
            {saving ? 'Saving...' : 'Save Product'}
          </button>
        </div>
      </div>

      {error && <p className="text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{error}</p>}

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-slate-800 mb-4">Basic Information</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Product Name *</label>
            <input required value={form.name || ''} onChange={(e) => set('name', e.target.value)} className={inputClass} placeholder="Eagle 4-Passenger Luxury Golf Cart" />
          </div>
          <div>
            <label className={labelClass}>Model *</label>
            <input required value={form.model || ''} onChange={(e) => set('model', e.target.value)} className={inputClass} placeholder="EG2028KSZ" />
          </div>
          <div>
            <label className={labelClass}>Category *</label>
            <select
              required
              value={form.category || ''}
              onChange={(e) => set('category', e.target.value)}
              className={inputClass}
            >
              <option value="" disabled>
                Select a category
              </option>
              {categoryNames.map((name) => (
                <option key={name} value={name}>
                  {name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className={labelClass}>Price (USD)</label>
            <input value={form.price || ''} onChange={(e) => set('price', e.target.value)} className={inputClass} placeholder="9,995" />
          </div>
          <div className="sm:col-span-2">
            <ImageUploader label="Main Image" images={form.image ? [form.image] : []} onChange={(list) => set('image', list[0] || '')} />
          </div>
          <div className="sm:col-span-2">
            <ImageUploader label="Gallery Images (drag multiple)" images={form.images || []} onChange={(list) => set('images', list)} multiple />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Short Description</label>
            <input value={form.shortDescription || ''} onChange={(e) => set('shortDescription', e.target.value)} className={inputClass} placeholder="Short summary shown on cards" />
          </div>
          <div className="sm:col-span-2">
            <label className={labelClass}>Full Description</label>
            <textarea rows={3} value={form.description || ''} onChange={(e) => set('description', e.target.value)} className={`${inputClass} resize-none`} placeholder="Detailed product description" />
          </div>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-slate-800 mb-4">Specifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            ['passengerCapacity', 'Passenger Capacity *', 'number'],
            ['motorPower', 'Motor Power', 'text'],
            ['batteryType', 'Battery Type', 'text'],
            ['batteryCapacity', 'Battery Capacity', 'text'],
            ['maxSpeed', 'Max Speed', 'text'],
            ['range', 'Range', 'text'],
            ['dimensions', 'Dimensions', 'text'],
            ['loadCapacity', 'Load Capacity', 'text'],
            ['controller', 'Controller', 'text'],
            ['brakingSystem', 'Braking System', 'text'],
            ['chargingTime', 'Charging Time', 'text'],
          ].map(([key, label, type]) => (
            <div key={key as string}>
              <label className={labelClass}>{label}</label>
              <input
                required={key === 'passengerCapacity'}
                type={type}
                value={form[key] ?? ''}
                onChange={(e) => set(key as string, e.target.value)}
                className={inputClass}
              />
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-slate-800 mb-4">Customization Options</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className={labelClass}>Available Colors (comma separated)</label>
            <input value={form.colors || ''} onChange={(e) => set('colors', e.target.value)} className={inputClass} placeholder="White, Black, Hunter Green" />
          </div>
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input type="checkbox" checked={Boolean(form.enclosed)} onChange={(e) => set('enclosed', e.target.checked)} className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
            Enclosed
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input type="checkbox" checked={Boolean(form.solarRoof)} onChange={(e) => set('solarRoof', e.target.checked)} className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
            Solar Roof
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
            <input type="checkbox" checked={Boolean(form.cargoBox)} onChange={(e) => set('cargoBox', e.target.checked)} className="rounded border-slate-300 text-emerald-600 focus:ring-emerald-500" />
            Cargo Box
          </label>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <h2 className="text-base font-semibold text-slate-800 mb-4">Features & Certifications</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className={labelClass}>Features (comma separated)</label>
            <textarea rows={3} value={form.features || ''} onChange={(e) => set('features', e.target.value)} className={`${inputClass} resize-none`} placeholder="Lithium Battery, AC Motor, LED Headlights" />
          </div>
          <div>
            <label className={labelClass}>Certifications (comma separated)</label>
            <textarea rows={3} value={form.certifications || ''} onChange={(e) => set('certifications', e.target.value)} className={`${inputClass} resize-none`} placeholder="ISO9001, CE, EEC" />
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-2 pb-8">
        <button type="button" onClick={() => router.push('/admin/products')} className="text-sm font-medium text-slate-600 hover:text-slate-800 px-4 py-2 rounded-lg transition-colors">Cancel</button>
        <button type="submit" disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">
          {saving ? 'Saving...' : 'Save Product'}
        </button>
      </div>
    </form>
  );
}
