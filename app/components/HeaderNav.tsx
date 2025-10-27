import Link from 'next/link';

export default function HeaderNav() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-xl bg-surface/80 border-b border-border/60">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-semibold tracking-tight text-primary">
          AtlasRoam
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted md:flex">
          <a href="#destinations" className="transition hover:text-foreground">
            Destinations
          </a>
          <a href="#journeys" className="transition hover:text-foreground">
            Journeys
          </a>
          <a href="#insights" className="transition hover:text-foreground">
            Insights
          </a>
          <a href="#plan" className="transition hover:text-foreground">
            Plan
          </a>
          <a href="#faq" className="transition hover:text-foreground">
            FAQ
          </a>
        </nav>
        <a
          href="#plan"
          className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-primary/40 transition hover:-translate-y-0.5 hover:shadow-xl"
        >
          Design My Journey
        </a>
      </div>
    </header>
  );
}
