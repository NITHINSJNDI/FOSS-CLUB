import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { User } from 'lucide-react';
import { useRef, useState } from 'react';
import { TEAM_MEMBERS } from '../data/clubData';

gsap.registerPlugin(useGSAP, ScrollTrigger);

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="h-3.5 w-3.5" aria-hidden="true">
      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14Zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75ZM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68Zm1.39 9.94v-8.37H5.5v8.37h2.77Z" />
    </svg>
  );
}

export function TeamRoster() {
  const sectionRef = useRef<HTMLElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const [reducedMotion] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );

  useGSAP(
    () => {
      if (reducedMotion) return;

      gsap.fromTo(
        '.team-heading-mask',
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
        '.member-tile',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            once: true,
          },
        },
      );
    },
    { scope: sectionRef, dependencies: [reducedMotion] },
  );

  return (
    <section
      id="crew"
      ref={sectionRef}
      className="bg-[#050708] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-medium tracking-widest text-[#4ADE80] uppercase">
              Leadership
            </p>
            <div className="mt-3 overflow-hidden">
              <h2 className="team-heading-mask text-3xl font-bold tracking-tight text-[#F4F6F5] sm:text-5xl">
                Core Members
              </h2>
            </div>
          </div>
          <p className="text-xs text-[#8E98A4]">
            Student organizers &amp; faculty coordinator
          </p>
        </div>

        {/* Panoramic 6-column portrait gallery */}
        <div className="mt-10 grid grid-cols-2 gap-5 md:grid-cols-3 xl:grid-cols-6">
          {TEAM_MEMBERS.map((member, idx) => {
            const num = String(idx + 1).padStart(2, '0');
            const isHovered = hoveredId === member.id;
            const isDimmed = hoveredId !== null && !isHovered;

            return (
              <article
                key={member.id}
                onMouseEnter={() => setHoveredId(member.id)}
                onMouseLeave={() => setHoveredId(null)}
                className={`member-tile flex flex-col transition-opacity duration-200 ${
                  isDimmed ? 'opacity-65' : 'opacity-100'
                }`}
              >
                <div
                  className={`relative aspect-[3/4] w-full overflow-hidden rounded-xl transition-[transform,box-shadow] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isHovered
                      ? '-translate-y-1.5 scale-[1.02] shadow-[0_18px_40px_-14px_rgba(34,179,79,0.45)]'
                      : 'translate-y-0 scale-100'
                  }`}
                >
                  {member.avatarUrl ? (
                    <img
                      src={member.avatarUrl}
                      alt={`${member.name}, ${member.role}`}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="relative flex h-full w-full items-center justify-center bg-[radial-gradient(ellipse_at_75%_18%,rgba(34,179,79,0.26),transparent_62%),linear-gradient(160deg,#0D1518_0%,#050708_100%)]">
                      <div
                        aria-hidden="true"
                        className="noise-overlay pointer-events-none absolute inset-0"
                      />
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/[0.05]">
                        <User className="h-6 w-6 text-[#4ADE80]/80" aria-hidden="true" />
                      </div>
                    </div>
                  )}

                  <span className="absolute top-3 left-3 font-mono text-[10px] font-medium tracking-widest text-[#8E98A4]/80">
                    {num}
                  </span>
                </div>

                <div className="mt-3.5 flex flex-1 flex-col justify-between">
                  <div>
                    <p className="text-[11px] font-semibold tracking-wider text-[#4ADE80] uppercase">
                      {member.role}
                    </p>
                    <h3 className="mt-1 font-['Space_Grotesk'] text-base font-semibold text-[#F4F6F5]">
                      {member.name}
                    </h3>
                  </div>

                  <div className="mt-2.5 flex items-center gap-3">
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} (${member.role}) GitHub`}
                      className="text-[#8E98A4] transition-colors duration-150 hover:text-[#4ADE80] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80]"
                    >
                      <GithubIcon />
                    </a>
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} (${member.role}) LinkedIn`}
                      className="text-[#8E98A4] transition-colors duration-150 hover:text-[#4ADE80] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80]"
                    >
                      <LinkedinIcon />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
