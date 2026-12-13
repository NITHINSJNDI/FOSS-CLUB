import { useEffect, useState } from 'react';

interface IntroLoaderProps {
  onComplete: () => void;
}

export function IntroLoader({ onComplete }: IntroLoaderProps) {
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (prefersReducedMotion) {
      const fadeTimer = window.setTimeout(() => setExiting(true), 120);
      const doneTimer = window.setTimeout(onComplete, 360);
      return () => {
        window.clearTimeout(fadeTimer);
        window.clearTimeout(doneTimer);
      };
    }

    // 620ms left-to-center glide + ~530ms hold = 1150ms, then 500ms fade/lift (< 2s total)
    const exitTimer = window.setTimeout(() => setExiting(true), 1150);
    const doneTimer = window.setTimeout(onComplete, 1680);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading FOSS Club CIT"
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#050708] px-6 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
        exiting ? 'pointer-events-none -translate-y-4 opacity-0' : 'translate-y-0 opacity-100'
      }`}
    >
      <div className="pointer-events-none absolute inset-0 bg-grid-subtle opacity-45" />

      <div className="relative flex flex-col items-center">
        <div className="intro-slide flex items-center gap-3 sm:gap-4">
          <span className="flex h-11 w-11 items-center justify-center overflow-hidden rounded-lg border border-[#22B34F]/50 bg-white p-0.5 sm:h-12 sm:w-12">
            <img
              src="/fossclub-cit-logo.png"
              alt="FOSS Club CIT logo"
              className="h-full w-full object-contain"
            />
          </span>

          <span className="font-['Syne'] text-3xl font-bold tracking-tight text-[#F4F6F5] sm:text-5xl">
            FOSS Club CIT
          </span>

          <span
            aria-hidden="true"
            className="intro-cursor inline-block h-7 w-2.5 rounded-[2px] bg-[#22B34F] sm:h-9 sm:w-3"
          />
        </div>

        <div
          aria-hidden="true"
          className="intro-bar mt-4 h-[2px] w-full rounded-full bg-gradient-to-r from-[#22B34F] via-[#4ADE80] to-transparent"
        />
      </div>
    </div>
  );
}
