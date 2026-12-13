import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useCallback, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { Hero } from './components/Hero';
import { IntroLoader } from './components/IntroLoader';
import { JoinFooter } from './components/JoinFooter';
import { MomentsMarquee } from './components/MomentsMarquee';
import { Navbar } from './components/Navbar';
import { ScrollRail } from './components/ScrollRail';
import { ScrollZoomSection } from './components/ScrollZoomSection';
import { SectionDivider } from './components/SectionDivider';
import { TeamRoster } from './components/TeamRoster';
import { ToolsLab3D } from './components/ToolsLab3D';

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function App() {
  const [introVisible, setIntroVisible] = useState(true);

  const handleIntroComplete = useCallback(() => {
    setIntroVisible(false);
  }, []);

  useGSAP(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    if (prefersReducedMotion || isCoarsePointer) {
      return;
    }

    const lenis = new Lenis({
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
    };
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#050708] text-[#F4F6F5]">
      {introVisible && <IntroLoader onComplete={handleIntroComplete} />}

      <Navbar />
      <ScrollRail />

      <main>
        <Hero introDone={!introVisible} />
        <SectionDivider />

        <ScrollZoomSection>
          <AboutSection />
        </ScrollZoomSection>
        <SectionDivider />

        <ScrollZoomSection>
          <ToolsLab3D />
        </ScrollZoomSection>
        <SectionDivider />

        <ScrollZoomSection>
          <MomentsMarquee />
        </ScrollZoomSection>
        <SectionDivider />

        <ScrollZoomSection>
          <TeamRoster />
        </ScrollZoomSection>
        <SectionDivider />
      </main>

      <ScrollZoomSection>
        <JoinFooter />
      </ScrollZoomSection>
    </div>
  );
}

export default App;
