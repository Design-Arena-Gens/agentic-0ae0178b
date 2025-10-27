import { journeys } from '@/data/travelData';

export default function JourneyShowcase() {
  return (
    <section id="journeys" className="section-shell" aria-labelledby="journeys-heading">
      <div className="md:flex md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="section-heading">Signature journeys</p>
          <h2 id="journeys-heading" className="section-title">
            Deeply researched itineraries ready to customize for you
          </h2>
          <p className="section-subtitle">
            Each signature journey is prototyped with on-the-ground tastemakers so you can start planning with confidence and
            personalize every moment.
          </p>
        </div>
        <div className="mt-6 md:mt-0">
          <span className="rounded-full border border-primary/50 bg-primary/15 px-4 py-2 text-xs uppercase tracking-[0.4em] text-primary">
            Concierge supported
          </span>
        </div>
      </div>
      <div className="mt-12 grid gap-8 lg:grid-cols-3">
        {journeys.map((journey) => (
          <article key={journey.id} className="glass-panel flex h-full flex-col justify-between">
            <div className="space-y-6">
              <div>
                <h3 className="text-2xl font-semibold text-white">{journey.title}</h3>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-400">{journey.duration}</p>
                <p className="mt-3 text-sm text-slate-300">{journey.summary}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Highlights</p>
                <ul className="mt-3 flex flex-wrap gap-2 text-xs text-slate-200">
                  {journey.regions.map((region) => (
                    <li key={region} className="rounded-full border border-border/60 bg-surface-muted/60 px-3 py-1">
                      {region}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-border/70 bg-surface-muted/70 p-5">
                <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Pacing preview</p>
                <ul className="mt-3 space-y-3 text-sm text-slate-200">
                  {journey.days.map((day) => (
                    <li key={day.title}>
                      <p className="font-semibold text-white">{day.day}</p>
                      <p className="text-slate-300">{day.title}</p>
                      <p className="text-xs text-slate-400">{day.description}</p>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <button className="mt-8 w-full rounded-2xl border border-primary/60 bg-primary/10 px-4 py-3 text-sm font-semibold text-primary transition hover:bg-primary/30 hover:text-white">
              Request custom build
            </button>
          </article>
        ))}
      </div>
    </section>
  );
}
