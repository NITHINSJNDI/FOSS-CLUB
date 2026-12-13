import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CLUB_META } from '../data/clubData';
import { HeroAmbientCanvas } from './HeroAmbientCanvas';
import { SparkWordmark } from './SparkWordmark';

gsap.registerPlugin(useGSAP, ScrollTrigger);

interface HeroProps {
  introDone: boolean;
}

export function Hero({ introDone }: HeroProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  const [inView, setInView] = useState(true);
  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.05 },
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (reducedMotion) return;
    const onPointerMove = (e: PointerEvent) => {
      if (!glowRef.current) return;
      const x = (e.clientX / window.innerWidth - 0.5) * 38;
      const y = (e.clientY / window.innerHeight - 0.5) * 26;
      glowRef.current.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', onPointerMove);
  }, [reducedMotion]);

  useGSAP(
    () => {
      if (reducedMotion || !introDone) return;

      gsap.fromTo(
        '.hero-enter',
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.08, ease: 'power3.out' },
      );

      // Hero Exit Zoom-Out Parallax
      gsap.to(stageRef.current, {
        scale: 0.9,
        opacity: 0.15,
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });
    },
    { scope: sectionRef, dependencies: [introDone, reducedMotion] },
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden bg-[#050708] px-4 pt-20 pb-10 sm:px-6 lg:px-8"
    >
      {/* Film grain */}
      <div aria-hidden="true" className="noise-overlay pointer-events-none absolute inset-0 z-[1]" />

      {/* Centered Vertical Stage (pointer-events-none on wrappers so globe drags work across open areas) */}
      <div
        ref={stageRef}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-5xl flex-col items-center text-center will-change-transform"
      >
        {/* 1. SparkWordmark (logo badge removed per user) */}
        <div className="hero-enter pointer-events-auto">
          <SparkWordmark text="FOSS CLUB CIT CHENNAI" />
        </div>

        {/* 2. Main Headline (Above the Wireframe Globe) */}
        <div className="hero-enter mt-4 overflow-hidden sm:mt-5">
          <h1 className="font-['Syne'] text-[clamp(2rem,4.2vw,3.6rem)] font-extrabold leading-[1.06] tracking-[-0.03em]">
            <span className="text-[#F5F7F6]">Code in Public. </span>
            <span
              style={{
                backgroundImage: 'linear-gradient(90deg, #22B34F 0%, #4ADE80 100%)',
              }}
              className="bg-clip-text text-transparent"
            >
              Ship Together.
            </span>
          </h1>
        </div>

        {/* 3. Rotatable 3D Wireframe Globe (Middle) */}
        <div className="hero-enter pointer-events-auto relative my-4 h-[23svh] w-full max-w-[280px] cursor-grab active:cursor-grabbing sm:my-5 sm:h-[32svh] sm:max-w-2xl">
          <div
            ref={glowRef}
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 h-44 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#22B34F]/20 blur-[68px] transition-transform duration-300 ease-out sm:h-56 sm:w-96"
          />
          <HeroAmbientCanvas inView={inView} reducedMotion={reducedMotion} />
        </div>

        {/* 4. Concise Subtitle & Single CTA (Bottom) */}
        <p className="hero-enter max-w-xl text-sm leading-relaxed text-[#8E98A4] sm:text-base">
          {CLUB_META.description}
        </p>

        <div className="hero-enter pointer-events-auto mt-6">
          <a
            href="#join"
            className="btn-press inline-flex items-center gap-2 rounded-full bg-[#22B34F] px-6 py-2.5 text-sm font-semibold text-[#050708] hover:bg-[#4ADE80] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
          >
            Join the Club
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
