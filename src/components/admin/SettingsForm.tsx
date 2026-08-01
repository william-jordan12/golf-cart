'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

const FIELDS: { key: string; label: string; placeholder?: string; type?: string; helper?: string }[] = [
  { key: 'siteName', label: 'Site Name', placeholder: 'Eagle EV' },
  { key: 'email', label: 'Email Address', placeholder: 'sales@eagle-ev.com', type: 'email' },
  { key: 'phone', label: 'Phone Number', placeholder: '+86 123 456 7890' },
  { key: 'whatsappNumber', label: 'WhatsApp Number (digits only, incl. country code)', placeholder: '861234567890' },
  { key: 'whatsappText', label: 'WhatsApp Button Text', placeholder: 'Chat on WhatsApp' },
  { key: 'address', label: 'Address', placeholder: 'Enter your company address' },
  { key: 'facebook', label: 'Facebook URL', placeholder: 'https://facebook.com/...', type: 'url' },
  { key: 'linkedin', label: 'LinkedIn URL', placeholder: 'https://linkedin.com/company/...', type: 'url' },
  { key: 'visitorNotifications', label: 'Visitor notifications', type: 'toggle', helper: 'Notify me in the admin panel when a new visitor enters the site' },
];

export default function SettingsForm({ initial }: { initial: Record<string, string> }) {
  const router = useRouter();
  const [form, setForm] = useState<Record<string, string>>(() => {
    const state: Record<string, string> = {};
    for (const field of FIELDS) {
      state[field.key] = initial[field.key] || (field.type === 'toggle' ? 'on' : '');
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
          {FIELDS.map((field) =>
            field.type === 'toggle' ? (
              <div key={field.key} className="flex items-center justify-between gap-4">
                <div>
                  <label className="block text-xs font-medium text-slate-600">{field.label}</label>
                  {field.helper && <p className="text-xs text-slate-400 mt-0.5">{field.helper}</p>}
                </div>
                <button
                  type="button"
                  role="switch"
                  aria-checked={form[field.key] === 'on'}
                  onClick={() => setForm((f) => ({ ...f, [field.key]: f[field.key] === 'on' ? 'off' : 'on' }))}
                  className={`w-11 h-6 rounded-full transition-colors shrink-0 ${form[field.key] === 'on' ? 'bg-emerald-600' : 'bg-slate-300'}`}
                >
                  <span
                    className={`block w-5 h-5 bg-white rounded-full shadow transition-transform ${
                      form[field.key] === 'on' ? 'translate-x-5' : 'translate-x-0.5'
                    }`}
                  />
                </button>
              </div>
            ) : (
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
            )
          )}
        </div>
        <button type="submit" disabled={saving} className="bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 text-white text-sm font-medium px-6 py-2.5 rounded-lg transition-colors">
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  );
}
