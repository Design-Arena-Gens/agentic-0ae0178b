import Link from 'next/link';

const metrics = [
  { label: 'Destinations scouted', value: '120+' },
  { label: 'Local insiders', value: '340' },
  { label: 'Guest satisfaction', value: '97%' }
];

export default function HeroSection() {
  return (
    <section className="section-shell pt-32" aria-labelledby="hero-heading">
      <div className="grid gap-12 md:grid-cols-[1.15fr_0.85fr] md:gap-16">
        <div className="space-y-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/40 bg-primary/10 px-4 py-1 text-sm text-primary">
            Travel Designers Since 2010
          </span>
          <div>
            <h1 id="hero-heading" className="font-heading text-4xl font-semibold leading-tight text-white md:text-5xl">
              A travel guide designed to feel like your personal concierge
            </h1>
            <p className="mt-6 text-lg text-slate-300 md:text-xl">
              Unlock curated itineraries, destination insights, and real-time planning tools drawn from our network of local
              insiders across six continents.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <Link
              href="#destinations"
              className="w-full rounded-full bg-primary px-6 py-3 text-center text-sm font-semibold uppercase tracking-widest text-slate-950 transition hover:-translate-y-0.5 hover:bg-primary-muted sm:w-auto"
            >
              Explore Destinations
            </Link>
            <a
              className="w-full rounded-full border border-border/70 px-6 py-3 text-center text-sm font-semibold uppercase tracking-widest text-slate-200 transition hover:bg-surface-muted sm:w-auto"
              href="#plan"
            >
              Craft My Trip
            </a>
          </div>
          <dl className="grid gap-6 sm:grid-cols-3">
            {metrics.map((metric) => (
              <div key={metric.label} className="rounded-2xl border border-border/60 bg-surface/60 p-4 text-slate-300">
                <dt className="text-xs uppercase tracking-[0.3em] text-slate-400">{metric.label}</dt>
                <dd className="mt-3 text-3xl font-semibold text-white">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="relative grid place-items-center">
          <div className="glass-panel relative overflow-hidden">
            <div className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-primary/20 blur-2xl" aria-hidden />
            <div className="absolute -bottom-10 left-1/3 h-32 w-32 rounded-full bg-accent/10 blur-3xl" aria-hidden />
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <span className="relative h-12 w-12 rounded-full bg-primary/20">
                  <span className="signal-dot left-2 top-2 animate-ping" aria-hidden />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Live climate intelligence</p>
                  <p className="text-xs text-slate-400">We update recommendations as seasons shift.</p>
                </div>
              </div>
              <div className="rounded-2xl border border-border/60 bg-surface-muted/70 p-5">
                <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Sample 7-day itinerary</p>
                <h2 className="mt-3 text-lg font-semibold text-white">Kyoto Blossom Reverie</h2>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  <li>• Tea ceremony with fourth-generation artisans</li>
                  <li>• Sunrise torii gate hike with cultural photographer</li>
                  <li>• Private ryokan stay with kaiseki tasting flight</li>
                </ul>
              </div>
              <div className="grid gap-3 text-sm text-slate-300 sm:grid-cols-2">
                <div className="rounded-2xl border border-border/60 bg-surface-muted/70 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Time to plan</p>
                  <p className="mt-2 text-xl font-semibold text-white">4 weeks</p>
                  <p className="mt-1 text-xs text-slate-400">Average lead time for bespoke journeys</p>
                </div>
                <div className="rounded-2xl border border-border/60 bg-surface-muted/70 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Sustainability score</p>
                  <p className="mt-2 text-xl font-semibold text-white">A- rating</p>
                  <p className="mt-1 text-xs text-slate-400">Certified by the Positive Impact Travel Council</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
