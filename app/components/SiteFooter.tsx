export default function SiteFooter() {
  return (
    <footer className="section-shell pb-16 pt-12 text-sm text-slate-400">
      <div className="flex flex-col gap-6 border-t border-border/60 pt-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-base font-semibold text-white">AtlasRoam Travel Studio</p>
          <p>Curating journeys that feel effortless, immersive, and intentional.</p>
        </div>
        <div className="flex flex-wrap gap-6">
          <a href="mailto:hello@atlasroam.com" className="transition hover:text-primary">
            hello@atlasroam.com
          </a>
          <a href="https://www.instagram.com" className="transition hover:text-primary" aria-label="Instagram">
            Instagram
          </a>
          <a href="https://www.pinterest.com" className="transition hover:text-primary" aria-label="Pinterest">
            Pinterest
          </a>
        </div>
      </div>
      <p className="mt-6 text-xs text-slate-500">© {new Date().getFullYear()} AtlasRoam. Crafted with curiosity.</p>
    </footer>
  );
}
