import { useMemo, useState } from 'react';
import { Camera, Expand, MapPin, Pause, Play, X } from 'lucide-react';
import { WORK_CATEGORIES, WORKS_GALLERY } from '../data/siteData';

export default function WorksSection() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedWork, setSelectedWork] = useState(null);
  const [isPaused, setIsPaused] = useState(false);

  const filteredWorks = useMemo(
    () =>
      activeCategory === 'All'
        ? WORKS_GALLERY
        : WORKS_GALLERY.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  // Repeat filtered items enough times so the seamless -50% marquee never has gaps
  const loopItems = useMemo(() => {
    const minCards = 6;
    const repeats = Math.max(1, Math.ceil(minCards / filteredWorks.length));
    const singleTrack = Array.from({ length: repeats }, () => filteredWorks).flat();
    return [...singleTrack, ...singleTrack];
  }, [filteredWorks]);

  const durationSeconds = Math.max(18, (loopItems.length / 2) * 5);

  return (
    <section id="works" className="py-20 bg-white border-y border-slate-200/70 scroll-mt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-widest uppercase text-brand-blue bg-sky-100 px-3 py-1 rounded-full">
              <Camera className="w-3.5 h-3.5" />
              My Works
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-extrabold text-brand-navy tracking-tight">
              Recent Waterproofing Projects
            </h2>
            <p className="mt-2 text-slate-600 max-w-xl">
              Live auto-scrolling showcase of our on-site work across Kathmandu. Hover to pause or
              click any card to inspect the full photo.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {WORK_CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-brand-navy text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-sky-50 hover:text-brand-blue'
                  }`}
                >
                  {category}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-label={isPaused ? 'Resume auto-scroll' : 'Pause auto-scroll'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-sm font-semibold border border-slate-200 bg-white text-brand-navy hover:bg-slate-100 transition-colors cursor-pointer"
            >
              {isPaused ? (
                <>
                  <Play className="w-3.5 h-3.5 text-emerald-600" />
                  Play
                </>
              ) : (
                <>
                  <Pause className="w-3.5 h-3.5 text-brand-blue" />
                  Pause
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Continuous Side-Card Drawer Loop */}
      <div className="relative marquee-wrapper">
        {/* Soft side fade edges */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10" />

        <div
          key={activeCategory}
          style={{ '--marquee-duration': `${durationSeconds}s` }}
          className={`animate-marquee-loop gap-6 px-4 py-2 ${isPaused ? 'is-paused' : ''}`}
        >
          {loopItems.map((work, idx) => (
            <button
              key={`${work.id}-${idx}`}
              type="button"
              onClick={() => setSelectedWork(work)}
              className="group text-left w-[290px] sm:w-[340px] shrink-0 bg-slate-50 rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-200">
                <img
                  src={work.image}
                  alt={work.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-navy/80 via-brand-navy/10 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-brand-navy/85 backdrop-blur-sm text-sky-200 text-xs font-semibold">
                  {work.category}
                </span>
                <span className="absolute bottom-3 right-3 w-9 h-9 rounded-full bg-white/90 text-brand-navy flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all shadow">
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="font-bold text-lg text-brand-navy group-hover:text-brand-blue transition-colors">
                    {work.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-600 leading-relaxed line-clamp-2">
                    {work.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-slate-200/70 flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <MapPin className="w-3.5 h-3.5 text-brand-sky" />
                  <span>{work.location}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selectedWork && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setSelectedWork(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedWork(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-brand-navy/80 hover:bg-brand-navy text-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="bg-slate-900 max-h-[70vh] flex items-center justify-center overflow-hidden">
              <img
                src={selectedWork.image}
                alt={selectedWork.title}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="p-6 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brand-blue">
                  {selectedWork.category} • {selectedWork.location}
                </span>
                <h3 className="text-xl font-bold text-brand-navy mt-1">{selectedWork.title}</h3>
                <p className="text-sm text-slate-600 mt-1">{selectedWork.description}</p>
              </div>
              <a
                href="#contact"
                onClick={() => setSelectedWork(null)}
                className="shrink-0 inline-flex items-center justify-center px-5 py-2.5 rounded-xl bg-brand-blue hover:bg-brand-navy text-white text-sm font-semibold transition-colors"
              >
                Request Similar Work
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
