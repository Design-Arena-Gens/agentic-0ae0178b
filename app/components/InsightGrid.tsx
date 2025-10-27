import { insights } from '@/data/travelData';

export default function InsightGrid() {
  return (
    <section id="insights" className="section-shell" aria-labelledby="insights-heading">
      <div className="md:flex md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="section-heading">Insider insights</p>
          <h2 id="insights-heading" className="section-title">
            Behind-the-scenes intelligence powering every itinerary
          </h2>
          <p className="section-subtitle">
            We fuse data science with lived experience to help you travel deeper, smarter, and more sustainably.
          </p>
        </div>
        <p className="mt-6 max-w-sm text-sm text-slate-300 md:mt-0">
          Receive a personalized travel briefing 30 days before departure featuring weather, cultural etiquette, and access
          codes to our concierge app.
        </p>
      </div>
      <div className="mt-12 grid gap-6 md:grid-cols-2">
        {insights.map((insight) => (
          <article key={insight.id} className="glass-panel flex gap-4">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-2xl">
              {insight.icon}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-white">{insight.title}</h3>
              <p className="mt-2 text-sm text-slate-300">{insight.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
