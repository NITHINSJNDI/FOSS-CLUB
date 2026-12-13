import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useRef, useState } from 'react';
import { ABOUT_PILLARS } from '../data/clubData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.about-heading-mask',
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
        '.about-stagger',
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 82%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      className="bg-[#050708] py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row: ABOUT FOSS + Logo on left, 2-Line Mission Statement on right */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="flex items-center gap-3.5">
            <span className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#22B34F]/40 bg-white p-1">
              <img
                src="/fossclub-cit-logo.png"
                alt="FOSS Club CIT logo"
                className="h-full w-full object-contain"
              />
            </span>
            <div>
              <div className="overflow-hidden">
                <h2 className="about-heading-mask font-['Syne'] text-2xl font-extrabold tracking-tight text-[#F4F6F5] sm:text-3xl">
                  ABOUT <span className="text-[#4ADE80]">FOSS</span>
                </h2>
              </div>
              <p className="about-stagger mt-0.5 text-xs font-medium tracking-wider text-[#8E98A4] uppercase">
                About the Club
              </p>
            </div>
          </div>

          <p className="about-stagger max-w-2xl font-['Space_Grotesk'] text-lg leading-snug text-[#F5F7F6] sm:text-xl">
            Chennai Institute of Technology&apos;s student-led FOSS United chapter. We host
            campus workshops, weekend build sprints, and collaborative open-source projects.
          </p>
        </div>

        {/* 3 Side-by-Side Horizontal Expanding Strips */}
        <div className="about-stagger mt-10 flex flex-col divide-y divide-white/10 border-y border-white/10 lg:h-[210px] lg:flex-row lg:divide-x lg:divide-y-0">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={pillar.number}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => setActiveIndex(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIndex(idx);
                  }
                }}
                aria-expanded={isActive}
                className={`group relative flex cursor-pointer flex-col justify-between p-6 transition-[flex-grow,background-color] duration-300 ease-out focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#4ADE80] lg:min-w-0 ${
                  isActive
                    ? 'bg-[#0B0F14]/65 lg:flex-[1.85]'
                    : 'bg-transparent hover:bg-white/[0.015] lg:flex-[0.95]'
                }`}
              >
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`font-mono text-xs font-semibold transition-colors duration-200 ${
                      isActive ? 'text-[#4ADE80]' : 'text-[#8E98A4]'
                    }`}
                  >
                    {pillar.number}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-[2px] w-6 transition-colors duration-200 ${
                      isActive ? 'bg-[#22B34F]' : 'bg-white/10'
                    }`}
                  />
                </div>

                <div className="mt-4">
                  <h3 className="text-lg font-semibold text-[#F5F7F6] sm:text-xl">
                    {pillar.title}
                  </h3>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isActive
                        ? 'mt-2 grid-rows-[1fr] opacity-100'
                        : 'mt-2 grid-rows-[1fr] opacity-75 lg:mt-0 lg:grid-rows-[0fr] lg:opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="text-sm leading-relaxed text-[#8E98A4]">
                        {pillar.description}
                      </p>
                      <p className="mt-3 text-xs font-medium text-[#4ADE80]">
                        {pillar.highlight}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
