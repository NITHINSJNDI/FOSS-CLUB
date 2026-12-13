import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ArrowUp, ArrowUpRight, Check, Copy } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { CLUB_META, contactInfo, FOOTER_LINKS } from '../data/clubData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function JoinFooter() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);
  const timerRef = useRef<number | null>(null);

  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.join-heading-mask',
        { yPercent: 100 },
        {
          yPercent: 0,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 86%',
            once: true,
          },
        },
      );

      gsap.fromTo(
        '.join-stagger',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 84%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  const handleCopy = async (key: 'email' | 'phone', value: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    setCopiedKey(key);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setCopiedKey(null);
    }, 2000);
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <>
      <section id="join" ref={sectionRef} className="bg-[#050708] py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          {/* Compact Top Header Split */}
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              <p className="join-stagger text-xs font-medium tracking-widest text-[#4ADE80] uppercase">
                Connect &amp; Join
              </p>
              <div className="mt-2 overflow-hidden">
                <h2 className="join-heading-mask text-[clamp(1.75rem,3vw,2.5rem)] font-extrabold tracking-tight text-[#F4F6F5]">
                  Build in the Open.
                </h2>
              </div>
              <p className="join-stagger mt-2 text-sm text-[#8E98A4]">
                Open to every branch and year at CIT Chennai. Drop by a clinic or reach out below.
              </p>
            </div>

            <div className="join-stagger shrink-0">
              <a
                href={CLUB_META.joinUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-press inline-flex items-center gap-2 rounded-full bg-[#22B34F] px-6 py-2.5 text-sm font-semibold text-[#050708] hover:bg-[#4ADE80] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4ADE80]"
              >
                Join the Chapter
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Compact 3-Column Horizontal Contact Strip */}
          <div className="join-stagger mt-10 grid grid-cols-1 divide-y divide-white/10 border-y border-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {/* 1. Email */}
            <div className="py-5 md:pr-6">
              <p className="text-xs font-medium tracking-wider text-[#4ADE80] uppercase">
                Email
              </p>
              <p className="mt-1.5 font-['Space_Grotesk'] text-base font-medium text-[#F4F6F5]">
                {contactInfo.email}
              </p>
              <div className="mt-3 flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => handleCopy('email', contactInfo.email)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 text-xs font-medium transition-colors duration-150 ${
                    copiedKey === 'email'
                      ? 'text-[#4ADE80]'
                      : 'text-[#8E98A4] hover:text-[#F4F6F5]'
                  }`}
                >
                  {copiedKey === 'email' ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      Copy email
                    </>
                  )}
                </button>
                <a
                  href={`mailto:${contactInfo.email}`}
                  className="inline-flex items-center gap-1 text-xs font-medium text-[#8E98A4] transition-colors duration-150 hover:text-[#4ADE80]"
                >
                  Send mail
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* 2. LinkedIn */}
            <div className="py-5 md:px-6">
              <p className="text-xs font-medium tracking-wider text-[#4ADE80] uppercase">
                LinkedIn
              </p>
              <a
                href={contactInfo.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="group mt-1.5 inline-flex items-center gap-1.5 font-['Space_Grotesk'] text-base font-medium text-[#F4F6F5] transition-colors hover:text-[#4ADE80]"
              >
                <span>FOSS Club CIT</span>
                <ArrowUpRight
                  className="h-4 w-4 text-[#8E98A4] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#4ADE80]"
                  aria-hidden="true"
                />
              </a>
              <p className="mt-2 truncate text-xs text-[#8E98A4]">
                {contactInfo.linkedinLabel}
              </p>
            </div>

            {/* 3. Direct Contact */}
            <div className="py-5 md:pl-6">
              <p className="text-xs font-medium tracking-wider text-[#4ADE80] uppercase">
                Direct Contact
              </p>
              <p className="mt-1.5 font-['Space_Grotesk'] text-base font-medium text-[#F4F6F5]">
                {contactInfo.primaryContactName} &bull; {contactInfo.primaryContactRole}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <span className="font-mono text-xs text-[#8E98A4]">{contactInfo.phone}</span>
                <button
                  type="button"
                  onClick={() => handleCopy('phone', contactInfo.phone)}
                  className={`inline-flex cursor-pointer items-center gap-1 text-xs font-medium transition-colors duration-150 ${
                    copiedKey === 'phone'
                      ? 'text-[#4ADE80]'
                      : 'text-[#8E98A4] hover:text-[#F4F6F5]'
                  }`}
                >
                  {copiedKey === 'phone' ? (
                    <>
                      <Check className="h-3 w-3" aria-hidden="true" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="h-3 w-3" aria-hidden="true" />
                      Copy
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Slim Footer Bar */}
      <footer className="border-t border-white/10 bg-[#050708] py-6">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
            <span className="font-['Space_Grotesk'] font-semibold text-[#F4F6F5]">
              {CLUB_META.name} &bull; {CLUB_META.institution}
            </span>
            <span className="text-[#8E98A4]/75">FOSS United Campus Chapter</span>
          </div>

          <nav aria-label="Footer links" className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.external ? '_blank' : undefined}
                rel={link.external ? 'noreferrer' : undefined}
                className="relative text-xs text-[#8E98A4] transition-colors duration-150 after:absolute after:right-0 after:-bottom-0.5 after:left-0 after:h-[1px] after:origin-left after:scale-x-0 after:bg-[#4ADE80] after:transition-transform after:duration-200 hover:text-[#4ADE80] hover:after:scale-x-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <button
            type="button"
            onClick={scrollToTop}
            className="btn-press inline-flex cursor-pointer items-center gap-1.5 self-start text-xs font-medium text-[#8E98A4] transition-colors duration-150 hover:text-[#4ADE80] lg:self-auto"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </footer>
    </>
  );
}
