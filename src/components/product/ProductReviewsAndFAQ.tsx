import React from 'react';
import { Star } from 'lucide-react';
import type { StudioTheme } from '../../engine/three/StudioEnvironment';
import { Accordion, type AccordionItem } from '../ui/Accordion';

const SAMPLE_REVIEWS = [
  {
    id: 'rev-1',
    author: 'Elena R. · Mastering Engineer',
    rating: 5,
    quote:
      'Sample Review: The clamping balance and breathable knit canopy make four-hour sessions effortless.',
  },
  {
    id: 'rev-2',
    author: 'Marcus T. · Sound Designer',
    rating: 5,
    quote:
      'Sample Review: Tactile rotary dial and instant transparency mode feel thoughtfully engineered.',
  },
  {
    id: 'rev-3',
    author: 'Priya K. · Creative Director',
    rating: 5,
    quote:
      'Sample Review: Deep Blue anodized shells look remarkable in both studio and travel setups.',
  },
];

const FAQ_ITEMS: AccordionItem[] = [
  {
    id: 'shipping',
    question: 'How fast is HELIOS shipping and delivery?',
    answer:
      'Demonstration policy: HELIOS ONE orders include complimentary express shipping with estimated delivery in 2–4 business days.',
  },
  {
    id: 'warranty',
    question: 'What does the HELIOS warranty cover?',
    answer:
      'Demonstration policy: Every HELIOS ONE includes a 1-year limited hardware warranty. Optional HELIOSCare+ extends coverage to 2 years.',
  },
  {
    id: 'returns',
    question: 'What is the return policy?',
    answer:
      'Demonstration policy: You can return undamaged HELIOS headphones and accessories within 30 days of delivery for a full refund.',
  },
  {
    id: 'wired',
    question: 'Does HELIOS ONE support wired USB-C audio?',
    answer:
      'Yes. You can connect via the included braided USB-C cable for 24-bit digital audio and simultaneous charging.',
  },
];

interface ProductReviewsAndFAQProps {
  studioTheme: StudioTheme;
}

export const ProductReviewsAndFAQ: React.FC<ProductReviewsAndFAQProps> = ({ studioTheme }) => {
  const isLight = studioTheme === 'light';

  return (
    <section
      id="support"
      className={`relative z-10 px-6 py-[80px] transition-colors duration-200 ${
        isLight
          ? 'bg-[#f5f5f7] text-[#1d1d1f]'
          : 'bg-[#2a2a2c] text-white'
      }`}
    >
      <div className="mx-auto max-w-[980px] space-y-16">
        {/* Sample Reviews */}
        <div>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p
                className={`text-[14px] font-semibold leading-[1.29] tracking-[-0.224px] ${
                  isLight ? 'text-[#0066cc]' : 'text-[#2997ff]'
                }`}
              >
                Sample Demonstration Reviews
              </p>
              <h2 className="apple-display-lg mt-2 text-[34px] sm:text-[40px]">
                Loved by studio listeners.
              </h2>
            </div>
            <div className="flex items-center gap-2 text-sm font-medium">
              <div className="flex text-amber-400">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <span>5.0 (Sample Demo Data)</span>
            </div>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SAMPLE_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className={`rounded-3xl border p-6 ${
                  isLight
                    ? 'border-black/10 bg-white'
                    : 'border-white/10 bg-[#141414]'
                }`}
              >
                <div className="flex gap-1 text-amber-400">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                  ))}
                </div>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isLight ? 'text-zinc-700' : 'text-zinc-300'
                  }`}
                >
                  &ldquo;{rev.quote}&rdquo;
                </p>
                <p className="mt-4 text-xs font-medium text-zinc-400">{rev.author}</p>
              </article>
            ))}
          </div>
        </div>

        {/* FAQ Accordion */}
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <p
              className={`text-xs font-semibold uppercase tracking-[0.22em] ${
                isLight ? 'text-blue-600' : 'text-blue-400'
              }`}
            >
              Support &amp; FAQ
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight">
              Questions, answered.
            </h2>
            <p className={`mt-3 text-sm ${isLight ? 'text-zinc-600' : 'text-zinc-400'}`}>
              Everything you need to know about HELIOS ONE shipping, warranty, and returns.
            </p>
          </div>
          <div className="md:col-span-2">
            <Accordion items={FAQ_ITEMS} studioTheme={studioTheme} />
          </div>
        </div>
      </div>
    </section>
  );
};
