import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { MOMENTS_LIST, type MomentItem } from '../data/clubData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function MomentsMarquee() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [selectedMoment, setSelectedMoment] = useState<MomentItem | null>(null);

  const hoveredRef = useRef(false);
  const directionRef = useRef(-1);
  const velocityBoostRef = useRef(0);
  const xPercentRef = useRef(0);

  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    hoveredRef.current = hoveredId !== null;
  }, [hoveredId]);

  useEffect(() => {
    if (!selectedMoment) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedMoment(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedMoment]);

  useGSAP(
    () => {
      if (reducedMotion || !trackRef.current) return;

      gsap.fromTo(
        '.moments-heading-mask',
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.moments-stagger',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      );

      const track = trackRef.current;
      const setSkew = gsap.quickTo(track, 'skewX', {
        duration: 0.45,
        ease: 'power3.out',
      });

      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: 'top bottom',
        end: 'bottom top',
        onUpdate: (self) => {
          const vel = self.getVelocity();
          if (Math.abs(vel) > 40) {
            directionRef.current = vel >= 0 ? -1 : 1;
          }
          const clampedBoost = Math.min(4.5, Math.abs(vel) / 450);
          velocityBoostRef.current = Math.max(velocityBoostRef.current, clampedBoost);

          const skewTarget = Math.max(-5, Math.min(5, -vel / 380));
          setSkew(hoveredRef.current ? 0 : skewTarget);
        },
      });

      const onTick = (_time: number, deltaTime: number) => {
        const dt = Math.min(0.05, deltaTime / 1000);
        velocityBoostRef.current = Math.max(0, velocityBoostRef.current - dt * 5.5);

        if (hoveredRef.current) {
          setSkew(0);
          return;
        }

        const baseSpeed = 2.6;
        const step =
          (baseSpeed + velocityBoostRef.current * 4.5) * dt * directionRef.current;

        xPercentRef.current += step;
        if (xPercentRef.current <= -50) xPercentRef.current += 50;
        if (xPercentRef.current > 0) xPercentRef.current -= 50;

        gsap.set(track, { xPercent: xPercentRef.current });
      };

      gsap.ticker.add(onTick);
      return () => {
        gsap.ticker.remove(onTick);
      };
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const stripItems = [...MOMENTS_LIST, ...MOMENTS_LIST];

  return (
    <section
      id="moments"
      ref={sectionRef}
      className="overflow-hidden bg-[#050708] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="max-w-2xl">
            <p className="moments-stagger text-xs font-medium tracking-widest text-[#4ADE80] uppercase">
              Club Moments
            </p>
            <div className="mt-3 overflow-hidden">
              <h2 className="moments-heading-mask text-3xl font-bold tracking-tight text-[#F4F6F5] sm:text-5xl">
                Contact Sheet.
              </h2>
            </div>
          </div>
          <p className="moments-stagger text-xs text-[#8E98A4]">
            Hover any frame to pause, or click to inspect
          </p>
        </div>
      </div>

      {/* Full-bleed angled editorial contact-sheet strip */}
      <div className="relative mt-12 py-6 md:-rotate-2">
        <div
          ref={trackRef}
          className={`flex items-center gap-6 px-4 will-change-transform ${
            reducedMotion ? 'overflow-x-auto' : 'w-max'
          }`}
        >
          {stripItems.map((item, idx) => {
            const key = `${item.id}-${idx}`;
            const isHovered = hoveredId === key;
            const isDimmed = hoveredId !== null && !isHovered;

            const sizeClass =
              item.aspect === 'wide'
                ? 'w-64 sm:w-[360px] aspect-[16/10]'
                : 'w-48 sm:w-[240px] aspect-[4/5]';

            return (
              <button
                key={key}
                type="button"
                onMouseEnter={() => setHoveredId(key)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedMoment(item)}
                className={`group relative shrink-0 cursor-pointer overflow-hidden text-left transition-[transform,opacity,box-shadow] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80] ${sizeClass} ${
                  isHovered
                    ? 'z-10 scale-[1.04] opacity-100 shadow-[0_20px_50px_-15px_rgba(34,179,79,0.45)]'
                    : isDimmed
                      ? 'opacity-55'
                      : 'opacity-100'
                }`}
              >
                {item.imageUrl ? (
                  <>
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      className="h-full w-full object-cover grayscale-[35%] transition-[filter,transform] duration-300 group-hover:scale-[1.02] group-hover:grayscale-0"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050708]/90 via-[#050708]/20 to-transparent"
                    />
                  </>
                ) : (
                  <div className="relative h-full w-full bg-[radial-gradient(ellipse_at_85%_18%,rgba(21,128,61,0.32),transparent_62%),linear-gradient(155deg,#0E151B_0%,#050708_100%)]">
                    <div
                      aria-hidden="true"
                      className="noise-overlay pointer-events-none absolute inset-0"
                    />
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-4 font-['Syne'] text-5xl font-extrabold leading-none text-white/[0.045] select-none sm:text-6xl"
                    >
                      {item.index}
                    </span>
                  </div>
                )}

                <div className="absolute inset-x-0 bottom-0 p-5">
                  <p className="text-[11px] font-medium tracking-wider text-[#4ADE80] uppercase">
                    {item.tag} &middot; {item.date}
                  </p>
                  <p className="mt-1 text-base font-semibold text-[#F4F6F5] sm:text-lg">
                    {item.title}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Minimal Lightbox Modal */}
      {selectedMoment && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedMoment.title}
          onClick={() => setSelectedMoment(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#050708]/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-white/[0.12] bg-[#0C1115]"
          >
            <button
              type="button"
              onClick={() => setSelectedMoment(null)}
              aria-label="Close preview"
              className="btn-press absolute top-4 right-4 z-10 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#050708]/85 text-[#F4F6F5] hover:text-[#4ADE80]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="relative aspect-[16/10] w-full overflow-hidden">
              {selectedMoment.imageUrl ? (
                <img
                  src={selectedMoment.imageUrl}
                  alt={selectedMoment.title}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_80%_20%,rgba(21,128,61,0.35),transparent_62%),linear-gradient(155deg,#0E151B_0%,#050708_100%)]">
                  <div
                    aria-hidden="true"
                    className="noise-overlay pointer-events-none absolute inset-0"
                  />
                  <span className="font-['Syne'] text-7xl font-extrabold text-white/[0.06] select-none">
                    {selectedMoment.index}
                  </span>
                </div>
              )}
            </div>

            <div className="p-6 sm:p-7">
              <p className="text-xs font-medium tracking-wider text-[#4ADE80] uppercase">
                {selectedMoment.tag} &middot; {selectedMoment.date}
              </p>
              <h3 className="mt-2 text-2xl font-bold text-[#F4F6F5]">
                {selectedMoment.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#8E98A4] sm:text-base">
                {selectedMoment.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
