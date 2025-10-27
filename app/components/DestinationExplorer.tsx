'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import clsx from 'clsx';
import { destinations, regions, travelStyles, type Destination, type TravelStyle } from '@/data/travelData';

const styleBadge: Record<TravelStyle, string> = {
  culture: 'bg-pink-500/20 text-pink-200 border-pink-400/30',
  adventure: 'bg-emerald-500/20 text-emerald-200 border-emerald-300/30',
  relaxation: 'bg-blue-500/20 text-blue-200 border-blue-300/30',
  food: 'bg-amber-500/20 text-amber-100 border-amber-300/30',
  nature: 'bg-teal-500/20 text-teal-100 border-teal-300/30'
};

export default function DestinationExplorer() {
  const [selectedRegion, setSelectedRegion] = useState<string>('All');
  const [selectedStyle, setSelectedStyle] = useState<TravelStyle | 'All'>('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDestinations = useMemo(() => {
    return destinations.filter((destination) => {
      const matchesRegion = selectedRegion === 'All' || destination.region === selectedRegion;
      const matchesStyle = selectedStyle === 'All' || destination.style === selectedStyle;
      const matchesSearch = destination.name.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesRegion && matchesStyle && matchesSearch;
    });
  }, [selectedRegion, selectedStyle, searchTerm]);

  return (
    <section id="destinations" className="section-shell" aria-labelledby="destinations-heading">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="section-heading">Destinations</p>
          <h2 id="destinations-heading" className="section-title">
            Handpicked places to inspire your next escape
          </h2>
          <p className="section-subtitle">
            Filter by region or travel style and discover the experiences that make each location unforgettable.
          </p>
        </div>
        <div className="glass-panel flex w-full flex-col gap-4 md:w-80">
          <label htmlFor="destination-search" className="text-xs uppercase tracking-[0.3em] text-slate-400">
            Search
          </label>
          <input
            id="destination-search"
            type="text"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search by city or country"
            className="rounded-2xl border border-border/70 bg-surface-muted/80 px-4 py-3 text-sm text-white outline-none transition focus:border-primary"
          />
          <div className="text-xs text-slate-400">
            {filteredDestinations.length} {filteredDestinations.length === 1 ? 'destination' : 'destinations'}
            {' '}showing
          </div>
        </div>
      </div>

      <div className="mt-10 space-y-6">
        <div className="flex flex-wrap gap-3">
          {regions.map((region) => (
            <button
              key={region}
              type="button"
              className={clsx('pill-button', selectedRegion === region && 'border-primary/80 bg-primary/20 text-white shadow-glow')}
              onClick={() => setSelectedRegion(region)}
            >
              {region}
            </button>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className={clsx('pill-button', selectedStyle === 'All' && 'border-primary/80 bg-primary/20 text-white shadow-glow')}
            onClick={() => setSelectedStyle('All')}
          >
            All Travel Styles
          </button>
          {travelStyles.map((style) => (
            <button
              key={style.id}
              type="button"
              className={clsx('pill-button', selectedStyle === style.id && 'border-primary/80 bg-primary/20 text-white shadow-glow')}
              onClick={() => setSelectedStyle(style.id)}
            >
              {style.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 md:grid-cols-2">
        {filteredDestinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>
    </section>
  );
}

function DestinationCard({ destination }: { destination: Destination }) {
  return (
    <article className="overflow-hidden rounded-3xl border border-border/70 bg-surface/60 shadow-lg shadow-black/20 transition hover:-translate-y-1 hover:border-primary/60 hover:shadow-glow">
      <div className="relative h-64 w-full overflow-hidden">
        <Image
          src={destination.image}
          alt={`${destination.name}, ${destination.country}`}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/10" aria-hidden />
        <div className="absolute bottom-6 left-6">
          <span className="rounded-full border border-white/50 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.4em] text-white/80">
            {destination.region}
          </span>
          <h3 className="mt-3 text-2xl font-semibold text-white">{destination.name}</h3>
          <p className="text-sm text-slate-200">{destination.country}</p>
        </div>
      </div>
      <div className="space-y-6 p-6">
        <p className="text-sm text-slate-300">{destination.description}</p>
        <div className="flex flex-wrap gap-2">
          <span className={clsx('rounded-full border px-3 py-1 text-xs font-medium uppercase tracking-[0.25em]', styleBadge[destination.style])}>
            {destination.style}
          </span>
          <span className="rounded-full border border-border/60 px-3 py-1 text-xs uppercase tracking-[0.3em] text-slate-300">
            Best: {destination.bestTime}
          </span>
        </div>
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Signature moments</p>
          <ul className="mt-3 grid gap-2 text-sm text-slate-200">
            {destination.highlights.map((highlight) => (
              <li key={highlight} className="flex items-start gap-2">
                <span aria-hidden className="mt-1 h-1.5 w-1.5 rounded-full bg-primary" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
        </div>
        <button className="w-full rounded-2xl border border-primary/60 bg-primary/15 px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/30 hover:text-white">
          View example itinerary
        </button>
      </div>
    </article>
  );
}
