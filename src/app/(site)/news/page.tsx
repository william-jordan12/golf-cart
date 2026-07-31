export default function NewsPage() {
  const articles = [
    { date: "2026-06-15", title: "Eagle EV Launches Next-Generation Lithium Golf Cart Fleet", excerpt: "The new EG2028KSZ features advanced 72V lithium battery technology with 30% increased range and faster charging times.", category: "Product Launch" },
    { date: "2026-05-20", title: "Eagle EV Expands to 5 New Markets in Southeast Asia", excerpt: "New distribution partnerships established in Thailand, Vietnam, Indonesia, Malaysia, and the Philippines.", category: "Company News" },
    { date: "2026-04-08", title: "ISO9001:2025 Recertification Achieved", excerpt: "Eagle EV successfully passes rigorous ISO9001:2025 recertification audit with zero non-conformities.", category: "Certification" },
    { date: "2026-03-12", title: "Eagle EV Showcases at GOLF Asia 2026", excerpt: "Featured our complete product line at Asia's largest golf industry exhibition in Singapore.", category: "Events" },
    { date: "2026-02-01", title: "New 23-Seat Airport Shuttle Bus Released", excerpt: "The EG8023LS sets a new standard for electric airport ground transportation with 130km range.", category: "Product Launch" },
    { date: "2026-01-10", title: "Eagle EV Partners with Major Resort Chain", excerpt: "Signed a 3-year fleet supply agreement for 200 electric vehicles across 15 resort properties.", category: "Partnership" },
  ];

  return (
    <div className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-bold text-slate-800">News & Updates</h1>
          <p className="text-slate-500 mt-2">Latest company news, product launches, and industry insights from Eagle EV</p>
        </div>
        <div className="mt-10 space-y-6">
          {articles.map((article) => (
            <article key={article.title} className="bg-white rounded-xl border border-slate-200 p-6 hover:shadow-lg hover:border-emerald-200 transition-all duration-300">
              <div className="flex items-center gap-3 mb-2">
                <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded">{article.category}</span>
                <span className="text-xs text-slate-400">{article.date}</span>
              </div>
              <h2 className="text-base font-semibold text-slate-800 hover:text-emerald-600 transition-colors">{article.title}</h2>
              <p className="text-sm text-slate-600 mt-1">{article.excerpt}</p>
              <button className="mt-3 text-sm font-medium text-emerald-600 hover:text-emerald-700 hover:underline transition-colors">Read More &rarr;</button>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
