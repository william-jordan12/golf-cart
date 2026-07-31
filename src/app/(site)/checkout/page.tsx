import { getSettings } from '@/lib/db';
import CheckoutFlow from '@/components/checkout/CheckoutFlow';

export const metadata = {
  title: 'Checkout',
  description: 'Review your basket, provide your details, and place an order inquiry.',
};

export default async function CheckoutPage() {
  const settings = await getSettings();

  return (
    <div className="min-h-[70vh] py-12 px-4 max-w-6xl mx-auto">
      <h1 className="text-2xl sm:text-3xl font-bold text-slate-800 mb-6">Checkout</h1>
      <CheckoutFlow settings={settings} />
    </div>
  );
}
