import Testimonials from '@/components/Testimonials';

export const metadata = {
  title: 'Customer Reviews',
  description: 'Read reviews from fleet operators, resorts, and golf courses around the world.',
};

export default function ReviewsPage() {
  return (
    <div className="pt-28 pb-16 min-h-screen">
      <Testimonials />
    </div>
  );
}
