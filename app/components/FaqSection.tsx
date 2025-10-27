'use client';

import { useState } from 'react';
import { faqs } from '@/data/travelData';

export default function FaqSection() {
  const [openItem, setOpenItem] = useState<string | null>(faqs[0]?.id ?? null);

  return (
    <section id="faq" className="section-shell" aria-labelledby="faq-heading">
      <div className="md:flex md:items-start md:justify-between">
        <div className="max-w-xl">
          <p className="section-heading">Your questions answered</p>
          <h2 id="faq-heading" className="section-title">
            Practical details for stress-free exploration
          </h2>
          <p className="section-subtitle">
            Still curious? Message our concierge team any time for tailored recommendations and trip support.
          </p>
        </div>
        <div className="mt-6 rounded-3xl border border-border/60 bg-surface/70 p-6 text-sm text-slate-300 md:mt-0 md:w-80">
          <p className="font-semibold text-white">Concierge hotline</p>
          <p className="mt-2">+1 (415) 555-0119</p>
          <p className="mt-1 text-xs text-slate-400">Available 24 hours while you travel.</p>
        </div>
      </div>
      <dl className="mt-10 space-y-4">
        {faqs.map((faq) => {
          const isOpen = openItem === faq.id;
          return (
            <div key={faq.id} className="overflow-hidden rounded-3xl border border-border/60 bg-surface/80">
              <dt>
                <button
                  type="button"
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  onClick={() => setOpenItem(isOpen ? null : faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={`${faq.id}-content`}
                >
                  <span className="text-base font-semibold text-white">{faq.question}</span>
                  <span className="text-xl text-primary" aria-hidden>
                    {isOpen ? '−' : '+'}
                  </span>
                </button>
              </dt>
              <dd
                id={`${faq.id}-content`}
                className={`grid transition-all duration-300 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
              >
                <div className="px-6 pb-6 text-sm text-slate-300">
                  <p>{faq.answer}</p>
                </div>
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
