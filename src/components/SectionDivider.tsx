import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function SectionDivider() {
  const lineRef = useRef<HTMLDivElement>(null);
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useGSAP(
    () => {
      if (reducedMotion || !lineRef.current) return;
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.85,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: lineRef.current,
            start: 'top 92%',
            once: true,
          },
        },
      );
    },
    { scope: lineRef, dependencies: [reducedMotion] },
  );

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
      <div
        ref={lineRef}
        aria-hidden="true"
        className="h-[1px] w-full origin-left bg-gradient-to-r from-[#22B34F]/60 via-white/15 to-transparent will-change-transform"
      />
    </div>
  );
}
