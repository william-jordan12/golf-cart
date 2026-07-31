'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const FIELDS = [
  { key: 'siteName', label: 'Site Name', placeholder: 'Eagle EV' },
  { key: 'email', label: 'Email Address', placeholder: 'sales@eagle-ev.com', type: 'email' },
  { key: 'phone', label: 'Phone Number', placeholder: '+86 123 456 7890' },
  { key: 'whatsappNumber', label: 'WhatsApp Number (digits only, incl. country code)', placeholder: '861234567890' },
  { key: 'whatsappText', label: 'WhatsApp Button Text', placeholder: 'Chat on WhatsApp' },
  { key: 'address', label: 'Address', placeholder: 'No. 1888, Suzhou Industrial Park, Jiangsu, China' },
  { key: 'facebook', label: 'Facebook URL', placeholder: 'https://facebook.com/...', type: 'url' },
  { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/company/...', type: 'url' },
];

export default function SettingsForm({ initial }: { initial: Record<string, string> }) {
  const router = useRouter();
  const [form, setForm] = useState<Record<string, string>>(() => {
    const state: Record<string, string> = {};
    for (const field of FIELDS) {
      state[field.key] = initial[field.key] || '';
    }
    return state;
  });
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setMessage(null);
    const res = await fetch('/api/admin/settings', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    });
    if (res.ok) {
      setMessage({ type: 'success', text: 'Settings saved. Changes are live on the site.' });
      router.refresh();
    } else {
      setMessage({ type: 'error', text: 'Failed to save settings' });
    }
    setSaving(false);
  };

  return (
    <div className="max-w-2xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-slate-800">Settings</h1>
        <p className="text-sm text-slate-500 mt-1">These appear in the header, footer, and contact page.</p>
      </div>

      {message && (
        <p className={`text-sm rounded-lg px-3 py-2 mb-4 ${message.type === 'success' ? 'text-emerald-700 bg-emerald-50 border border-emerald-200' : 'text-red-600 bg-red-50 border border-red-200'}`}>
          {message.text}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white rounded-xl border border-slate-200 p-6 space-y-4">
          {FIELDS.map((field) => (
            <div key={field.key}>
              <label className="block text-xs font-medium text-slate-600 mb-1">{field.label}</label>
              <input
                type={field.type || 'text'}
                value={form[field.key]}
                onChange={(e) => setForm((f) => ({ ...f, [field.key]: e.target.value }))}
                placeholder={field.placeholder}
                className="w-full px-3 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-white"
              />
            </div>
          ))}
        </div>
        <button type="submit" disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
