import FaqSection from '@/components/FaqSection';

export const metadata = {
  title: 'Frequently Asked Questions',
  description: 'Everything you need to know about our electric vehicles, ordering, and worldwide delivery.',
};

export default function FaqPage() {
  return (
    <div className="pt-28 pb-16 min-h-screen bg-slate-50">
      <FaqSection />
    </div>
  );
}
