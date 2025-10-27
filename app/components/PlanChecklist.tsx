const steps = [
  {
    title: 'Discovery consultation',
    description:
      'Tell us about your dream trip in a 25-minute video call. We map your interests, travel tempo, and non-negotiables.'
  },
  {
    title: 'Curated concepts',
    description:
      'Receive two concept boards with mood imagery, experience notes, lodging options, and transparent pricing tiers.'
  },
  {
    title: 'Itinerary architecture',
    description:
      'Our designers build a day-by-day plan, confirm availability, secure guides, and orchestrate dining reservations.'
  },
  {
    title: 'Departure briefing',
    description:
      'Get a digital travel wallet with confirmations, offline maps, tipping guides, and emergency contact protocols.'
  },
  {
    title: 'On-trip concierge',
    description:
      'Message our concierge team 24/7 for last-minute upgrades, restaurant waitlists, or alternate weather plans.'
  }
];

export default function PlanChecklist() {
  return (
    <section id="plan" className="section-shell" aria-labelledby="plan-heading">
      <div className="glass-panel">
        <p className="section-heading">Plan with ease</p>
        <div className="md:flex md:items-start md:justify-between">
          <div className="max-w-xl">
            <h2 id="plan-heading" className="section-title">
              Your concierge-led planning pathway
            </h2>
            <p className="section-subtitle">
              We pair each traveler with a designer who orchestrates logistics, anticipates needs, and keeps surprises delightful.
            </p>
          </div>
          <a
            href="mailto:hello@atlasroam.com?subject=Start%20my%20journey"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold uppercase tracking-[0.35em] text-slate-900 transition hover:bg-primary-muted md:mt-0"
          >
            Start planning
          </a>
        </div>
        <ol className="mt-10 space-y-6">
          {steps.map((step, index) => (
            <li key={step.title} className="rounded-3xl border border-border/70 bg-surface-muted/60 p-6">
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:gap-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-base font-semibold text-primary">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm text-slate-300">{step.description}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
