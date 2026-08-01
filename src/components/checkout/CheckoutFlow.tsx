'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useInquiryStore, type InquiryItem } from '@/store/useInquiryStore';
import { formatPrice } from '@/lib/pricing';
import { PAYMENT_METHODS, CONTACT_PREFERENCES, type SiteSettings } from '@/types';
import PaymentLogo from './PaymentLogo';

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  shippingAddress: string;
  billingAddress: string;
  billingSameAsShipping: boolean;
  paymentMethod: string;
  contactPreference: string;
  notes: string;
}

interface OrderResult {
  id: string;
  items: InquiryItem[];
  paymentMethod: string;
  contactPreference: string;
  lineItems: { name: string; model: string; quantity: number; price: number | null }[];
  total: number | null;
}

const ORDER_EMAIL = 'golfcartmarket@gmail.com';

function buildOrderMessage(result: OrderResult, form: FormState): string {
  const lines: string[] = [
    'Hello Golf Cart Market,',
    '',
    'I would like to pay online for the following order:',
    '',
  ];
  result.lineItems.forEach((li, i) => {
    const unit = formatPrice(li.price);
    const lineTotal = formatPrice(li.price === null ? null : li.price * li.quantity);
    lines.push(`${i + 1}. ${li.name} — ${unit} × ${li.quantity} = ${lineTotal}`);
  });
  lines.push(
    '',
    `TOTAL ORDER COST: ${formatPrice(result.total)}`,
    '',
    `My name: ${form.fullName}`,
    `My email: ${form.email}`,
    `My phone: ${form.phone}`,
    `Shipping address: ${form.shippingAddress.replace(/\n/g, ', ')}`,
    `Payment method: ${result.paymentMethod}`,
  );
  if (form.notes.trim()) lines.push(`Notes: ${form.notes}`);
  lines.push('', 'Please send me your payment details so I can complete this order. Thank you!');
  return lines.join('\n');
}

const initialForm: FormState = {
  fullName: '',
  email: '',
  phone: '',
  shippingAddress: '',
  billingAddress: '',
  billingSameAsShipping: true,
  paymentMethod: '',
  contactPreference: 'WhatsApp',
  notes: '',
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^\+?[0-9\s\-().]{7,20}$/;

function validate(form: FormState): Record<string, string> {
  const errors: Record<string, string> = {};
  if (!form.fullName.trim()) errors.fullName = 'Full name is required';
  if (!EMAIL_RE.test(form.email.trim())) errors.email = 'Please enter a valid email address';
  if (!PHONE_RE.test(form.phone.trim())) errors.phone = 'Please enter a valid phone number';
  if (!form.shippingAddress.trim()) errors.shippingAddress = 'Shipping address is required';
  if (!form.billingSameAsShipping && !form.billingAddress.trim()) errors.billingAddress = 'Billing address is required';
  if (!form.paymentMethod) errors.paymentMethod = 'Please select a payment method';
  if (!form.contactPreference) errors.contactPreference = 'Please select a contact preference';
  return errors;
}

const inputClass =
  'w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-400 focus:border-emerald-400 transition-shadow bg-white';
const labelClass = 'block text-sm font-medium text-slate-700 mb-1.5';
const sectionTitleClass = 'text-lg font-semibold text-slate-800 mb-4 flex items-center gap-2';

function SectionCard({ step, title, children }: { step: number; title: string; children: React.ReactNode }) {
  return (
    <section className="bg-white rounded-xl border border-slate-200 p-5 sm:p-6">
      <h2 className={sectionTitleClass}>
        <span className="w-6 h-6 rounded-full bg-emerald-600 text-white text-xs font-bold flex items-center justify-center shrink-0">{step}</span>
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function CheckoutFlow({ settings }: { settings: SiteSettings }) {
  const { items, clearAll, updateQuantity, removeItem } = useInquiryStore();
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState<OrderResult | null>(null);
  const [copied, setCopied] = useState(false);
  const openedRef = useRef(false);

  const totalItems = useMemo(() => items.reduce((sum, i) => sum + i.quantity, 0), [items]);

  const set = (key: keyof FormState, value: string | boolean) => setForm((f) => ({ ...f, [key]: value }));

  const subject = result ? `Online payment request — order of ${formatPrice(result.total)}` : '';
  const messageBody = useMemo(() => (result ? buildOrderMessage(result, form) : ''), [result, form]);
  const mailtoHref = result ? `mailto:${ORDER_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(messageBody)}` : '';
  const whatsappHref = result && settings.whatsappNumber ? `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(messageBody)}` : '';

  const handleCopy = async () => {
    const text = `To: ${ORDER_EMAIL}\nSubject: ${subject}\n\n${messageBody}`;
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  };

  useEffect(() => {
    if (!result || openedRef.current) return;
    openedRef.current = true;
    if (result.contactPreference === 'Email' && mailtoHref) {
      window.location.href = mailtoHref;
    } else if (result.contactPreference === 'WhatsApp' && whatsappHref) {
      window.open(whatsappHref, '_blank', 'noopener,noreferrer');
    }
  }, [result, mailtoHref, whatsappHref]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;

    setSubmitting(true);
    setServerError('');
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          billingSameAsShipping: form.billingSameAsShipping,
          items,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.error || 'Something went wrong. Please try again.');
        return;
      }
      clearAll();
      setResult({ ...data.order, lineItems: data.lineItems ?? [], total: data.total ?? null });
    } catch {
      setServerError('Network error. Please check your connection and try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (result) {
    const destination = result.contactPreference === 'WhatsApp' ? (settings.whatsappNumber ? `WhatsApp ${settings.whatsappNumber}` : ORDER_EMAIL) : ORDER_EMAIL;
    return (
      <div className="max-w-2xl mx-auto bg-white rounded-xl border border-slate-200 p-6 sm:p-10">
        <div className="text-center">
          <div className="w-16 h-16 mx-auto bg-emerald-100 rounded-full flex items-center justify-center mb-4">
            <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
          </div>
          <h1 className="text-2xl font-bold text-slate-800">Order Received!</h1>
          <p className="text-slate-500 mt-2">Reference <span className="font-mono font-semibold text-slate-800">{result.id}</span></p>
          <p className="text-slate-500 text-sm mt-1">
            Your order details are below and ready to send via {result.contactPreference === 'WhatsApp' ? 'WhatsApp' : 'email'} so we can confirm your order
            and share payment instructions for <span className="font-medium text-slate-700">{result.paymentMethod}</span>.
          </p>
        </div>

        <div className="mt-6 bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex items-start justify-between gap-3">
            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Send to</p>
              <p className="text-sm font-semibold text-slate-800 truncate mt-0.5">{destination}</p>
            </div>
            <button onClick={handleCopy} className="shrink-0 text-xs font-medium text-emerald-600 border border-emerald-200 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors">
              {copied ? 'Copied!' : 'Copy message'}
            </button>
          </div>
          <div className="px-4 py-3 border-b border-slate-200">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500">Subject</p>
            <p className="text-sm font-semibold text-slate-800 mt-0.5">{subject}</p>
          </div>
          <div className="px-4 py-4">
            <p className="text-xs font-medium uppercase tracking-wide text-slate-500 mb-2">Message</p>
            <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 leading-relaxed select-text">{messageBody}</pre>
          </div>
        </div>

        <div className="mt-5 space-y-3">
          {result.contactPreference === 'WhatsApp' && whatsappHref && (
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 w-full bg-emerald-500 hover:bg-emerald-600 text-white font-medium py-3 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
              Send via WhatsApp
            </a>
          )}
          {result.contactPreference === 'Email' && (
            <a
              href={mailtoHref}
              className="flex items-center justify-center gap-2 w-full bg-slate-800 hover:bg-slate-900 text-white font-medium py-3 rounded-lg transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
              Open in Email
            </a>
          )}
          <button
            onClick={handleCopy}
            className="flex items-center justify-center gap-2 w-full bg-white hover:bg-slate-50 text-slate-700 border border-slate-300 font-medium py-3 rounded-lg transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" /></svg>
            {copied ? 'Copied!' : 'Copy message'}
          </button>
        </div>

        <p className="text-xs text-slate-400 text-center mt-4">If your email or WhatsApp didn't open automatically, tap the button above to send your payment request to {destination}.</p>

        <div className="text-center">
          <Link href="/products" className="mt-6 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700 transition-colors">
            Continue Shopping →
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="max-w-xl mx-auto bg-white rounded-xl border border-slate-200 p-10 text-center">
        <svg className="w-16 h-16 mx-auto text-slate-300 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" /></svg>
        <h1 className="text-xl font-semibold text-slate-800">Your basket is empty</h1>
        <p className="text-slate-500 text-sm mt-1">Add products to your basket to start a checkout.</p>
        <Link href="/products" className="mt-6 inline-block bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-medium px-6 py-3 rounded-lg transition-colors">
          Browse Products
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-start">
      <form onSubmit={handleSubmit} noValidate className="lg:col-span-3 space-y-6">
        <SectionCard step={1} title="Customer Information">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className={labelClass} htmlFor="fullName">Full Name *</label>
              <input id="fullName" type="text" value={form.fullName} onChange={(e) => set('fullName', e.target.value)} className={`${inputClass} ${errors.fullName ? 'border-red-400' : ''}`} placeholder="John Smith" />
              {errors.fullName && <p className="text-xs text-red-500 mt-1">{errors.fullName}</p>}
            </div>
            <div>
              <label className={labelClass} htmlFor="email">Email Address *</label>
              <input id="email" type="email" value={form.email} onChange={(e) => set('email', e.target.value)} className={`${inputClass} ${errors.email ? 'border-red-400' : ''}`} placeholder="john@company.com" />
              {errors.email && <p className="text-xs text-red-500 mt-1">{errors.email}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="phone">Phone Number *</label>
              <input id="phone" type="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} className={`${inputClass} ${errors.phone ? 'border-red-400' : ''}`} placeholder="+1 (555) 123-4567" />
              {errors.phone && <p className="text-xs text-red-500 mt-1">{errors.phone}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className={labelClass} htmlFor="shippingAddress">Shipping Address *</label>
              <textarea id="shippingAddress" rows={3} value={form.shippingAddress} onChange={(e) => set('shippingAddress', e.target.value)} className={`${inputClass} ${errors.shippingAddress ? 'border-red-400' : ''}`} placeholder="Street, city, state, ZIP, country" />
              {errors.shippingAddress && <p className="text-xs text-red-500 mt-1">{errors.shippingAddress}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-1.5 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.billingSameAsShipping}
                  onChange={(e) => set('billingSameAsShipping', e.target.checked)}
                  className="w-4 h-4 rounded border-slate-300 text-emerald-600 focus:ring-emerald-500"
                />
                Billing address is the same as shipping
              </label>
              {!form.billingSameAsShipping && (
                <div>
                  <label className={labelClass} htmlFor="billingAddress">Billing Address *</label>
                  <textarea id="billingAddress" rows={3} value={form.billingAddress} onChange={(e) => set('billingAddress', e.target.value)} className={`${inputClass} ${errors.billingAddress ? 'border-red-400' : ''}`} placeholder="Street, city, state, ZIP, country" />
                  {errors.billingAddress && <p className="text-xs text-red-500 mt-1">{errors.billingAddress}</p>}
                </div>
              )}
            </div>
          </div>
        </SectionCard>

        <SectionCard step={2} title="Payment Method">
          <p className="text-sm text-slate-500 mb-4">Choose how you'd like to pay. Our team will confirm payment details with you.</p>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {PAYMENT_METHODS.map((method) => {
              const selected = form.paymentMethod === method;
              return (
                <button
                  key={method}
                  type="button"
                  onClick={() => { set('paymentMethod', method); setErrors((err) => ({ ...err, paymentMethod: '' })); }}
                  className={`relative flex flex-col items-center gap-2.5 px-3 py-3 rounded-xl border transition-all ${
                    selected ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500' : 'border-slate-300 hover:border-emerald-300 hover:bg-slate-50'
                  }`}
                >
                  <span className={`absolute top-2 right-2 w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${selected ? 'border-emerald-600' : 'border-slate-300'}`}>
                    {selected && <span className="w-2 h-2 rounded-full bg-emerald-600" />}
                  </span>
                  <PaymentLogo method={method} />
                  <span className="text-xs font-medium text-slate-800 text-center leading-tight">{method}</span>
                </button>
              );
            })}
          </div>
          {errors.paymentMethod && <p className="text-xs text-red-500 mt-2">{errors.paymentMethod}</p>}
        </SectionCard>

        <SectionCard step={3} title="Send Your Order Details">
          <p className="text-sm text-slate-500 mb-4">Choose how you'd like to send your order request. Your email or WhatsApp will open with all the details pre-filled and ready to send.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {CONTACT_PREFERENCES.map((pref) => {
              const selected = form.contactPreference === pref;
              const isWhatsApp = pref === 'WhatsApp';
              return (
                <button
                  key={pref}
                  type="button"
                  onClick={() => set('contactPreference', pref)}
                  className={`flex items-center gap-3 px-4 py-3.5 rounded-lg border transition-all ${
                    selected
                      ? isWhatsApp
                        ? 'border-emerald-500 bg-emerald-50 ring-1 ring-emerald-500'
                        : 'border-blue-500 bg-blue-50 ring-1 ring-blue-500'
                      : 'border-slate-300 hover:border-slate-400 hover:bg-slate-50'
                  }`}
                >
                  {isWhatsApp ? (
                    <svg className="w-6 h-6 text-emerald-500" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" /></svg>
                  ) : (
                    <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  )}
                  <div>
                    <p className="text-sm font-medium text-slate-800">{pref}</p>
                    <p className="text-xs text-slate-500">{isWhatsApp ? 'Instant chat' : 'Written confirmation'}</p>
                  </div>
                </button>
              );
            })}
          </div>
        </SectionCard>

        <SectionCard step={4} title="Notes (Optional)">
          <textarea
            rows={3}
            value={form.notes}
            onChange={(e) => set('notes', e.target.value)}
            className={inputClass}
            placeholder="Delivery time, customization needs, or anything else we should know..."
          />
        </SectionCard>

        {serverError && <p className="text-sm text-red-500 bg-red-50 border border-red-200 rounded-lg px-4 py-3">{serverError}</p>}

        <button
          type="submit"
          disabled={submitting}
          className="w-full bg-emerald-600 hover:bg-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-semibold py-3.5 rounded-lg transition-colors"
        >
          {submitting ? 'Submitting...' : `Place Order Inquiry (${totalItems} item${totalItems === 1 ? '' : 's'})`}
        </button>
        <p className="text-xs text-slate-400 text-center">Placing the order opens your email or WhatsApp with the full order details ready to send to our team. No payment is taken during checkout.</p>
      </form>

      <div className="lg:col-span-2 lg:sticky lg:top-6">
        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200 bg-slate-50">
            <h2 className="text-lg font-semibold text-slate-800">Order Summary</h2>
            <p className="text-xs text-slate-500 mt-0.5">{totalItems} item{totalItems === 1 ? '' : 's'} · Pricing confirmed by our sales team</p>
          </div>
          <ul className="divide-y divide-slate-100 max-h-80 overflow-y-auto">
            {items.map((item: InquiryItem) => (
              <li key={item.productId} className="px-5 py-3.5 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-slate-800 truncate">{item.name}</p>
                  <p className="text-xs text-slate-500 font-mono">Model: {item.model}</p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <button type="button" onClick={() => updateQuantity(item.productId, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-slate-100 transition-colors text-sm">−</button>
                  <span className="text-sm font-medium w-6 text-center">{item.quantity}</span>
                  <button type="button" onClick={() => updateQuantity(item.productId, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center rounded border border-slate-300 text-slate-600 hover:bg-slate-100 transition-colors text-sm">+</button>
                  <button type="button" onClick={() => removeItem(item.productId)} className="p-1 text-slate-400 hover:text-red-500 transition-colors" aria-label="Remove">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>
          <div className="px-5 py-4 border-t border-slate-200 bg-slate-50 flex justify-between items-center">
            <span className="text-sm text-slate-600">Total quantity</span>
            <span className="text-lg font-bold text-slate-800">{totalItems}</span>
          </div>
        </div>
        <div className="mt-4 flex justify-between px-1">
          <Link href="/products" className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">← Continue browsing</Link>
          <button type="button" onClick={clearAll} className="text-sm text-slate-500 hover:text-red-500 transition-colors">Clear basket</button>
        </div>
      </div>
    </div>
  );
}
