import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';

gsap.registerPlugin(useGSAP);

interface StarFlareDef {
  id: number;
  xPct: number;
  yPct: number;
  size: number;
  duration: number;
  delay: number;
}

interface EmberStreakDef {
  id: number;
  xPct: number;
  yPct: number;
  dx: number;
  dy: number;
  size: number;
  duration: number;
  delay: number;
}

// 3 calm, smaller 4-point star flares (8px-14px) anchored to outer edges
const STAR_FLARES: StarFlareDef[] = [
  { id: 1, xPct: 2, yPct: 10, size: 12, duration: 2.7, delay: 0.0 },
  { id: 2, xPct: 52, yPct: -10, size: 14, duration: 3.2, delay: 0.9 },
  { id: 3, xPct: 98, yPct: 14, size: 10, duration: 2.5, delay: 1.6 },
];

// 4 subtle energy sparks (2px-4px) with short drift (10px-20px) & calm fade (1.8s-2.6s)
const EMBER_STREAKS: EmberStreakDef[] = [
  { id: 1, xPct: 10, yPct: 0, dx: -10, dy: -16, size: 3, duration: 2.0, delay: 0.2 },
  { id: 2, xPct: 36, yPct: -4, dx: 6, dy: -18, size: 2.5, duration: 2.4, delay: 0.85 },
  { id: 3, xPct: 74, yPct: -2, dx: 11, dy: -15, size: 3.5, duration: 1.9, delay: 1.35 },
  { id: 4, xPct: 95, yPct: 24, dx: 16, dy: -11, size: 2.5, duration: 2.5, delay: 0.5 },
];

interface SparkWordmarkProps {
  text?: string;
  className?: string;
}

export function SparkWordmark({
  text = 'FOSS CLUB CIT CHENNAI',
  className = '',
}: SparkWordmarkProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const timelinesRef = useRef<gsap.core.Timeline[]>([]);
  const [hovered, setHovered] = useState(false);
  const [inView, setInView] = useState(true);
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const { contextSafe } = useGSAP(
    () => {
      timelinesRef.current = [];
      if (reducedMotion) return;

      const flares = gsap.utils.toArray<HTMLElement>('.spark-star-flare');
      flares.forEach((node, index) => {
        const spec = STAR_FLARES[index];
        if (!spec) return;

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.65,
          delay: spec.delay,
        });

        tl.fromTo(
          node,
          { scale: 0.45, rotation: 0, opacity: 0 },
          {
            scale: 1,
            rotation: 22,
            opacity: 0.72,
            duration: spec.duration * 0.45,
            ease: 'power2.out',
          },
        ).to(node, {
          scale: 0.45,
          rotation: 42,
          opacity: 0,
          duration: spec.duration * 0.55,
          ease: 'power2.inOut',
        });

        timelinesRef.current.push(tl);
      });

      const embers = gsap.utils.toArray<HTMLElement>('.spark-ember-streak');
      embers.forEach((node, index) => {
        const spec = EMBER_STREAKS[index];
        if (!spec) return;

        const angleDeg = (Math.atan2(spec.dy, spec.dx) * 180) / Math.PI;

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 0.55,
          delay: spec.delay,
        });

        tl.fromTo(
          node,
          { x: 0, y: 0, rotation: angleDeg, scaleX: 0.7, opacity: 0 },
          {
            x: spec.dx * 0.4,
            y: spec.dy * 0.4,
            scaleX: 1.1,
            opacity: 0.75,
            duration: spec.duration * 0.3,
            ease: 'power2.out',
          },
        ).to(node, {
          x: spec.dx,
          y: spec.dy,
          scaleX: 0.6,
          opacity: 0,
          duration: spec.duration * 0.7,
          ease: 'power1.out',
        });

        timelinesRef.current.push(tl);
      });
    },
    { scope: rootRef, dependencies: [reducedMotion] },
  );

  const triggerHoverSurge = contextSafe(() => {
    if (reducedMotion) return;
    const surgeNodes = gsap.utils.toArray<HTMLElement>('.spark-hover-flare');
    gsap.fromTo(
      surgeNodes,
      { scale: 0.5, rotation: 0, opacity: 0 },
      {
        scale: 1,
        rotation: 36,
        opacity: 0.75,
        duration: 0.4,
        stagger: 0.08,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(surgeNodes, {
            scale: 0.5,
            opacity: 0,
            duration: 0.6,
            ease: 'power2.inOut',
          });
        },
      },
    );
  });

  useEffect(() => {
    timelinesRef.current.forEach((tl) => {
      if (!inView || reducedMotion) {
        tl.pause();
      } else {
        tl.play();
        tl.timeScale(hovered ? 1.25 : 1);
      }
    });
  }, [inView, hovered, reducedMotion]);

  return (
    <div
      ref={rootRef}
      onMouseEnter={() => {
        setHovered(true);
        triggerHoverSurge();
      }}
      onMouseLeave={() => setHovered(false)}
      className={`relative inline-flex items-center justify-center px-4 py-2 select-none ${className}`}
    >
      {!reducedMotion && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-visible">
          {STAR_FLARES.map((flare) => (
            <span
              key={`flare-${flare.id}`}
              style={{
                left: `${flare.xPct}%`,
                top: `${flare.yPct}%`,
                width: `${flare.size}px`,
                height: `${flare.size}px`,
              }}
              className="spark-star-flare absolute -translate-x-1/2 -translate-y-1/2 opacity-0 will-change-transform"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-full w-full"
                style={{
                  filter: 'drop-shadow(0 0 4px rgba(74, 222, 128, 0.55))',
                }}
              >
                <path
                  d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z"
                  fill="#4ADE80"
                />
                <path
                  d="M12 5L13.1 10.9L19 12L13.1 13.1L12 19L10.9 13.1L5 12L10.9 10.9Z"
                  fill="#FFFFFF"
                />
              </svg>
            </span>
          ))}

          {EMBER_STREAKS.map((ember) => (
            <span
              key={`ember-${ember.id}`}
              style={{
                left: `${ember.xPct}%`,
                top: `${ember.yPct}%`,
                width: `${ember.size * 2.4}px`,
                height: '2px',
                background:
                  'linear-gradient(90deg, rgba(34,179,79,0) 0%, #4ADE80 60%, #FFFFFF 100%)',
                boxShadow: '0 0 4px rgba(74, 222, 128, 0.55)',
              }}
              className="spark-ember-streak absolute -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 will-change-transform"
            />
          ))}

          {[
            { id: 'h1', xPct: 22, yPct: -4, size: 11 },
            { id: 'h2', xPct: 80, yPct: -2, size: 12 },
          ].map((hf) => (
            <span
              key={hf.id}
              style={{
                left: `${hf.xPct}%`,
                top: `${hf.yPct}%`,
                width: `${hf.size}px`,
                height: `${hf.size}px`,
              }}
              className="spark-hover-flare absolute -translate-x-1/2 -translate-y-1/2 opacity-0 will-change-transform"
            >
              <svg
                viewBox="0 0 24 24"
                className="h-full w-full"
                style={{ filter: 'drop-shadow(0 0 4px rgba(74, 222, 128, 0.6))' }}
              >
                <path
                  d="M12 0L14.2 9.8L24 12L14.2 14.2L12 24L9.8 14.2L0 12L9.8 9.8Z"
                  fill="#FFFFFF"
                />
              </svg>
            </span>
          ))}
        </span>
      )}

      <span
        style={{
          filter: hovered
            ? 'drop-shadow(0 0 14px rgba(34, 179, 79, 0.42))'
            : 'drop-shadow(0 0 10px rgba(34, 179, 79, 0.25))',
        }}
        className="relative font-['Syne',_'Space_Grotesk',_sans-serif] text-[clamp(1.05rem,3.6vw,2.1rem)] font-bold uppercase tracking-[0.12em] transition-[filter] duration-200 sm:tracking-[0.18em]"
      >
        {text === 'FOSS CLUB CIT CHENNAI' ? (
          <>
            <span className="text-[#FFFFFF]">FOSS CLUB</span>{' '}
            <span className="text-[#4ADE80]">CIT CHENNAI</span>
          </>
        ) : (
          <span className="text-[#FFFFFF]">{text}</span>
        )}
      </span>
    </div>
  );
}
