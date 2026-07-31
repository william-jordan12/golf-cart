'use client';

import { useState } from 'react';

interface Review {
  name: string;
  role: string;
  location: string;
  rating: number;
  text: string;
}

const REVIEWS: Review[] = [
  {
    name: 'Michael Turner',
    role: 'Fleet Manager, Palm Greens Resort',
    location: 'Florida, USA',
    rating: 5,
    text: 'Ordered 12 four-seater golf carts for our resort and they have been flawless. Guests love the smooth ride and the lithium batteries charge overnight. Delivery took only 3 weeks and our sales rep handled everything.',
  },
  {
    name: 'Sarah Chen',
    role: 'Operations Director, Airport Services Co.',
    location: 'Texas, USA',
    rating: 5,
    text: 'The shuttle buses we received are built tough and have held up great in daily airport use. Custom branding was applied exactly as requested. Outstanding quality for the price.',
  },
  {
    name: 'David Okafor',
    role: 'Owner, Community Golf Course',
    location: 'Georgia, USA',
    rating: 5,
    text: 'Switched our whole fleet to Eagle EV. The 6-seaters are a hit with members and the after-sales support has been responsive every time we call. Highly recommend them as a manufacturer.',
  },
  {
    name: 'James Whitfield',
    role: 'Purchasing Manager, Logistics Group',
    location: 'North Carolina, USA',
    rating: 4,
    text: 'Our cargo trucks arrived well crated and were easy to assemble. Quality is very good and the price beat our previous supplier. Only minor note is that shipping took a bit longer than quoted.',
  },
  {
    name: 'Linda Martinez',
    role: 'Club Manager, Lakeside Golf Club',
    location: 'Arizona, USA',
    rating: 4,
    text: 'Great carts overall and excellent communication during production. One small trim piece needed replacing and the spare part arrived in a week. Would buy from them again.',
  },
  {
    name: 'Robert Nguyen',
    role: 'Startup Founder, EV Rental Service',
    location: 'California, USA',
    rating: 3,
    text: 'The vehicles are decent value and the sales team is helpful. Our first batch had a couple of minor electrical issues that were resolved under warranty, but response time could be faster.',
  },
];

const FILTERS = [
  { label: 'All', value: 0 },
  { label: '5 Stars', value: 5 },
  { label: '4 Stars', value: 4 },
  { label: '3 Stars', value: 3 },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} star rating`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <svg key={i} className={`w-4 h-4 ${i <= rating ? 'text-amber-400' : 'text-slate-300'}`} fill="currentColor" viewBox="0 0 20 20">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.958a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.286 3.958c.3.922-.755 1.688-1.539 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.196-1.539-1.118l1.286-3.958a1 1 0 00-.364-1.118L2.063 9.385c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.958z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonials() {
  const [filter, setFilter] = useState(0);
  const visible = filter === 0 ? REVIEWS : REVIEWS.filter((r) => r.rating === filter);

  return (
    <section id="reviews" className="py-16 bg-slate-50 scroll-mt-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-800">Customer Reviews</h2>
          <p className="text-slate-500 mt-2 max-w-2xl mx-auto">Trusted by fleet operators, resorts, and golf courses around the world</p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {FILTERS.map((f) => (
              <button
                key={f.value}
                onClick={() => setFilter(f.value)}
                className={`px-4 py-1.5 text-sm font-medium rounded-full border transition-colors ${filter === f.value ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-white text-slate-600 border-slate-300 hover:border-emerald-400 hover:text-emerald-600'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visible.map((review) => (
            <div key={review.name} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col">
              <StarRating rating={review.rating} />
              <p className="text-sm text-slate-600 mt-4 leading-relaxed flex-1">&ldquo;{review.text}&rdquo;</p>
              <div className="mt-5 pt-4 border-t border-slate-100">
                <p className="text-sm font-semibold text-slate-800">{review.name}</p>
                <p className="text-xs text-slate-500">{review.role}</p>
                <p className="text-xs text-slate-400 mt-0.5">{review.location}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
