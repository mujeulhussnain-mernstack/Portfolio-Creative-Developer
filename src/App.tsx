import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from '@studio-freight/lenis';

// Components
import { CustomCursor } from './components/CustomCursor';
import { ParticleBackground } from './components/ParticleBackground';

// Sections
import { Hero } from './sections/Hero';
import { About } from './sections/About';
import { Projects } from './sections/Projects';
import { Skills } from './sections/Skills';
import { Contact } from './sections/Contact';

// Register GSAP plugins
gsap.registerPlugin(ScrollTrigger);

function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const loadingRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  // Initialize Lenis smooth scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    return () => {
      lenis.destroy();
      gsap.ticker.remove(lenis.raf);
    };
  }, []);

  // Loading animation
  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + Math.random() * 15;
      });
    }, 100);

    return () => clearInterval(interval);
  }, []);

  // Loading screen exit animation
  useEffect(() => {
    if (loadingProgress >= 100) {
      const tl = gsap.timeline();

      // Expand progress bar to fill screen
      tl.to(progressRef.current, {
        scaleX: 50,
        scaleY: 50,
        duration: 0.8,
        ease: 'power3.inOut',
      });

      tl.to(
        loadingRef.current,
        {
          opacity: 0,
          duration: 0.3,
          onComplete: () => setIsLoading(false),
        },
        '-=0.2'
      );

      // Reveal content
      tl.fromTo(
        contentRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.1'
      );
    }
  }, [loadingProgress]);

  // Refresh ScrollTrigger on load
  useEffect(() => {
    if (!isLoading) {
      ScrollTrigger.refresh();
    }
  }, [isLoading]);

  return (
    <>
      {/* Loading Screen */}
      {isLoading && (
        <div
          ref={loadingRef}
          className="loading-screen"
        >
          <div className="relative w-64 h-1 bg-white/10 rounded-full overflow-hidden">
            <div
              ref={progressRef}
              className="absolute left-0 top-0 h-full bg-cyan rounded-full origin-left"
              style={{
                width: `${Math.min(loadingProgress, 100)}%`,
                boxShadow: '0 0 20px rgba(0, 240, 255, 0.5)',
              }}
            />
          </div>
          <div className="absolute bottom-20 text-white/40 text-sm uppercase tracking-[0.3em]">
            Loading Experience
          </div>
        </div>
      )}

      {/* Custom Cursor */}
      <CustomCursor />

      {/* Particle Background */}
      <ParticleBackground />

      {/* Main Content */}
      <div ref={contentRef} className="relative" style={{ opacity: 0 }}>
        {/* Navigation */}
        <nav className="fixed top-0 left-0 right-0 z-[100] px-4 sm:px-6 lg:px-8 py-6">
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <a
              href="#"
              className="text-xl font-bold text-white hover:text-cyan transition-colors duration-300"
              data-cursor-hover
              data-cursor-scale="1.2"
            >
              AM<span className="text-cyan">.</span>
            </a>
            <div className="hidden md:flex items-center gap-8">
              {['About', 'Projects', 'Skills', 'Contact'].map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-sm text-white/60 hover:text-white transition-colors duration-300 relative group"
                  data-cursor-hover
                  data-cursor-scale="1.2"
                >
                  {item}
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-cyan group-hover:w-full transition-all duration-300" />
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Sections */}
        <main className="relative">
          <Hero />
          <div id="about">
            <About />
          </div>
          <div id="projects">
            <Projects />
          </div>
          <div id="skills">
            <Skills />
          </div>
          <div id="contact">
            <Contact />
          </div>
        </main>
      </div>
    </>
  );
}

export default App;
