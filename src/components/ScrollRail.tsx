import { useEffect, useState } from 'react';
import { SECTION_COORDS } from '../data/clubData';

export function ScrollRail() {
  const [activeId, setActiveId] = useState<string>(SECTION_COORDS[0].id);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    SECTION_COORDS.forEach((section) => {
      const el = document.getElementById(section.id);
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(section.id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0.01 },
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((o) => o.disconnect());
    };
  }, []);

  return (
    <aside
      aria-label="Section coordinate progress"
      className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
    >
      {SECTION_COORDS.map((item) => {
        const isActive = activeId === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={`Jump to ${item.label}`}
            className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#4ADE80]"
          >
            <span
              className={`font-mono text-[10px] tracking-widest transition-all duration-200 ${
                isActive
                  ? 'text-[#4ADE80] opacity-100'
                  : 'text-[#8E98A4] opacity-0 group-hover:opacity-100'
              }`}
            >
              {item.label}
            </span>
            <span
              className={`font-mono text-[11px] transition-colors duration-200 ${
                isActive ? 'font-semibold text-[#4ADE80]' : 'text-[#8E98A4]/60 group-hover:text-[#F4F6F5]'
              }`}
            >
              {item.code}
            </span>
            <span
              className={`h-[1px] transition-all duration-200 ${
                isActive
                  ? 'w-5 bg-[#22B34F]'
                  : 'w-2.5 bg-white/20 group-hover:w-4 group-hover:bg-white/50'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
