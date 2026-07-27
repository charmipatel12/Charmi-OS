import { useEffect } from 'react';
import Lenis from '@studio-freight/lenis';

import { GlobalBackground } from '@/components/GlobalBackground';
import { CustomCursor } from '@/components/ui/CustomCursor';
import { Navbar } from '@/components/ui/Navbar';
import { FloatingAI } from '@/components/ui/FloatingAI';
import { Hero } from '@/components/sections/Hero';
import { About } from '@/components/sections/About';
import { Journey } from '@/components/sections/Journey';
import { Skills } from '@/components/sections/Skills';
import { Projects } from '@/components/sections/Projects';
import { Certifications } from '@/components/sections/Certifications';
import { GithubUniverse } from '@/components/sections/GithubUniverse';
import { Contact } from '@/components/sections/Contact';
import { Resume } from '@/components/sections/Resume';
import { Footer } from '@/components/sections/Footer';

export default function Home() {
  useEffect(() => {
    const lenis = new Lenis({ 
      lerp: 0.1, 
      smoothWheel: true,
      wheelMultiplier: 1
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="relative min-h-screen text-foreground selection:bg-primary/30 selection:text-white">
      <CustomCursor />
      <GlobalBackground />
      <Navbar />
      
      <main className="flex flex-col items-center w-full">
        <Hero />
        <About />
        <Journey />
        <Skills />
        <Projects />
        <Certifications />
        <GithubUniverse />
        <Contact />
        <Resume />
      </main>

      <Footer />
      <FloatingAI />
    </div>
  );
}
