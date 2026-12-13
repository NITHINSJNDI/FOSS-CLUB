import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState, type ReactNode } from 'react';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface ScrollZoomSectionProps {
  children: ReactNode;
}

export function ScrollZoomSection({ children }: ScrollZoomSectionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useGSAP(
    () => {
      const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
      if (reducedMotion || isMobile || !wrapperRef.current) return;

      const el = wrapperRef.current;

      // Entering viewport: zoom in from 0.92 -> 1
      gsap.fromTo(
        el,
        { scale: 0.92, opacity: 0.35, transformOrigin: 'center center' },
        {
          scale: 1,
          opacity: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: el,
            start: 'top 95%',
            end: 'top 35%',
            scrub: 0.6,
          },
        },
      );

      // Leaving viewport: zoom out from 1 -> 0.92
      gsap.fromTo(
        el,
        { scale: 1, opacity: 1, transformOrigin: 'center center' },
        {
          scale: 0.92,
          opacity: 0.25,
          ease: 'none',
          immediateRender: false,
          scrollTrigger: {
            trigger: el,
            start: 'bottom 65%',
            end: 'bottom top',
            scrub: 0.6,
          },
        },
      );
    },
    { scope: wrapperRef, dependencies: [reducedMotion] },
  );

  return (
    <div
      ref={wrapperRef}
      style={{ transformOrigin: 'center center' }}
      className="will-change-[transform,opacity]"
    >
      {children}
    </div>
  );
}
