export interface FaqItem {
  question: string;
  answer: string;
  keywords: string[];
}

export const FAQS: FaqItem[] = [
  {
    question: 'What types of electric vehicles do you offer?',
    answer: 'We offer a comprehensive range including electric golf carts (2, 4, and 6 seater), utility and cargo trucks, sightseeing and shuttle buses, and street-legal low-speed vehicles (LSVs). We also build fully custom vehicles for specialized applications.',
    keywords: ['type', 'types', 'range', 'models', 'offer', 'product', 'golf cart', 'utility', 'shuttle', 'bus', 'lsv', 'vehicle'],
  },
  {
    question: 'Are your vehicles street legal?',
    answer: 'Many of our models can be configured as street-legal Low-Speed Vehicles (LSVs) compliant with federal standards, including headlights, taillights, turn signals, mirrors, seat belts, and DOT-approved tires. Let us know your local requirements and we will configure accordingly.',
    keywords: ['street', 'legal', 'lsv', 'law', 'road', 'register', 'dot', 'license', 'highway'],
  },
  {
    question: 'What batteries do you use — lithium or lead-acid?',
    answer: 'We offer both. Lithium batteries (LiFePO4) are lighter, charge faster, last 2,000+ cycles, and require no maintenance. Lead-acid batteries are more affordable upfront. Many customers choose lithium for lower total cost of ownership.',
    keywords: ['battery', 'batteries', 'lithium', 'lead', 'acid', 'lifepo4', 'charge', 'power'],
  },
  {
    question: 'What is the range and top speed?',
    answer: 'Range depends on configuration: typically 40–60 miles for lithium models and 30–50 miles for lead-acid models on a full charge. Top speed is 14–19 mph for standard golf carts and up to 25 mph for street-legal LSV configurations.',
    keywords: ['range', 'speed', 'fast', 'miles', 'km', 'distance', 'mph', 'top'],
  },
  {
    question: 'Do you offer custom or OEM builds?',
    answer: 'Yes. We support full customization including custom paint colors, seating configurations, cargo beds, enclosures, solar roofs, branding and logos, and fleet-specific options. Our in-house R&D team handles OEM/ODM projects end to end.',
    keywords: ['custom', 'oem', 'odm', 'logo', 'color', 'brand', 'paint', 'configure', 'modify', 'private'],
  },
  {
    question: 'What is the production lead time?',
    answer: 'Standard models typically ship in 2–4 weeks. Custom/OEM orders generally take 4–8 weeks depending on complexity and order size. We provide a confirmed schedule before production begins.',
    keywords: ['lead', 'time', 'delivery', 'ship', 'shipping', 'production', 'manufacturing', 'how long', 'when', 'ready'],
  },
  {
    question: 'What is the minimum order quantity (MOQ)?',
    answer: 'Our standard MOQ is 1 unit for stock models, so you can start with a single sample or test unit. For fully custom OEM builds with branding, MOQ is typically 10 units. Volume pricing applies for larger orders.',
    keywords: ['moq', 'minimum', 'quantity', 'order', 'sample', 'test', 'volume', 'bulk', 'wholesale', 'how many'],
  },
  {
    question: 'Do you ship internationally?',
    answer: 'Yes — we offer worldwide delivery. We export to 100+ countries across North America, Europe, Southeast Asia, Africa, and Oceania. We handle ocean freight, LCL/FCL containers, door-to-door shipping, and provide all export documentation including certificates of origin.',
    keywords: ['ship', 'shipping', 'international', 'export', 'freight', 'port', 'container', 'overseas', 'import', 'worldwide', 'delivery'],
  },
  {
    question: 'What warranty do you provide?',
    answer: 'We offer a 1-year warranty covering the frame and major electrical components, plus a 3-year battery warranty on lithium models. Extended warranty packages are available on request.',
    keywords: ['warranty', 'guarantee', 'cover', 'repair', 'defect', 'return', 'after-sales'],
  },
  {
    question: 'Do you provide spare parts and after-sales support?',
    answer: 'Yes. We stock a full range of spare parts and offer after-sales technical support, including remote troubleshooting and on-site service arrangements. Parts ship globally within 24–48 hours.',
    keywords: ['spare', 'parts', 'after', 'sales', 'support', 'service', 'maintenance', 'repair', 'tech'],
  },
  {
    question: 'What are your payment terms?',
    answer: 'We accept T/T (bank transfer), PayPal, and credit card for orders. Standard terms are 30% deposit with the balance before shipment, or 100% T/T for stock units. Letters of credit are available for larger container orders.',
    keywords: ['payment', 'pay', 'price', 'deposit', 'tt', 'bank', 'transfer', 'paypal', 'credit', 'terms', 'invoice', 'cost'],
  },
  {
    question: 'How do I request a quote?',
    answer: 'Use the "Add to Basket" button on any product to build your quote, then proceed to checkout, or contact our sales team through the Contact page. We respond within 24 hours with a customized quotation.',
    keywords: ['quote', 'price', 'pricing', 'cost', 'estimate', 'inquiry', 'buy', 'purchase', 'how do i', 'contact'],
  },
  {
    question: 'Do vehicles arrive assembled or as CKD kits?',
    answer: 'Vehicles can be shipped fully assembled or as semi-knocked-down (SKD) kits to reduce freight cost. SKD kits include a detailed assembly manual and video guide, and most can be assembled in 1–2 hours with basic tools.',
    keywords: ['assembl', 'kit', 'ckd', 'skd', 'knocked', 'flat', 'crate', 'crated', 'box', 'build'],
  },
];

export function findFaqAnswer(input: string): FaqItem | null {
  const query = input.toLowerCase();
  let best: FaqItem | null = null;
  let bestScore = 0;
  for (const item of FAQS) {
    let score = 0;
    for (const kw of item.keywords) {
      if (query.includes(kw)) score += kw.length > 4 ? 2 : 1;
    }
    if (score > bestScore) {
      bestScore = score;
      best = item;
    }
  }
  return bestScore > 0 ? best : null;
}
