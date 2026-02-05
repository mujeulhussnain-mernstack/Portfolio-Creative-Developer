import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas, useFrame } from '@react-three/fiber';
import { Icosahedron, TorusKnot } from '@react-three/drei';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

// 3D Shape Component
function FloatingShapes() {
  const groupRef = useRef<THREE.Group>(null);
  const icosahedronRef = useRef<THREE.Mesh>(null);
  const torusRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (groupRef.current) {
      groupRef.current.rotation.y = state.clock.elapsedTime * 0.1;
      groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.2) * 0.1;
    }
    if (icosahedronRef.current) {
      icosahedronRef.current.rotation.x = state.clock.elapsedTime * 0.3;
      icosahedronRef.current.rotation.z = state.clock.elapsedTime * 0.2;
    }
    if (torusRef.current) {
      torusRef.current.rotation.y = state.clock.elapsedTime * 0.25;
      torusRef.current.rotation.x = Math.cos(state.clock.elapsedTime * 0.15) * 0.2;
    }
  });

  return (
    <group ref={groupRef}>
      {/* Wireframe Icosahedron */}
      <Icosahedron
        ref={icosahedronRef}
        args={[1.5, 0]}
        position={[-2.5, 0.5, 0]}
      >
        <meshBasicMaterial
          color="#00F0FF"
          wireframe
          transparent
          opacity={0.4}
        />
      </Icosahedron>

      {/* Solid Torus Knot */}
      <TorusKnot
        ref={torusRef}
        args={[1.2, 0.4, 100, 16]}
        position={[2.5, -0.5, -1]}
      >
        <meshStandardMaterial
          color="#00F0FF"
          emissive="#00F0FF"
          emissiveIntensity={0.3}
          roughness={0.2}
          metalness={0.8}
        />
      </TorusKnot>

      {/* Ambient light */}
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} color="#00F0FF" />
      <pointLight position={[-10, -10, -10]} intensity={0.5} color="#0080FF" />
    </group>
  );
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const subheadingRef = useRef<HTMLDivElement>(null);
  const scrollHintRef = useRef<HTMLDivElement>(null);
  const canvasContainerRef = useRef<HTMLDivElement>(null);
  const contentWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const subheading = subheadingRef.current;
    const scrollHint = scrollHintRef.current;
    const canvasContainer = canvasContainerRef.current;
    const contentWrapper = contentWrapperRef.current;

    if (!section || !heading || !subheading || !scrollHint || !canvasContainer || !contentWrapper) return;

    const ctx = gsap.context(() => {
      const lines = heading.querySelectorAll('.hero-line');

      // Initial reveal animation - ENTRANCE
      const entranceTl = gsap.timeline({ delay: 0.3 });

      // Fade in canvas container first
      entranceTl.fromTo(
        canvasContainer,
        { opacity: 0 },
        { opacity: 1, duration: 1.5, ease: 'power2.out' }
      );

      // Split text animation for heading
      entranceTl.fromTo(
        lines,
        {
          y: 120,
          opacity: 0,
          rotateX: -60,
        },
        {
          y: 0,
          opacity: 1,
          rotateX: 0,
          duration: 1.2,
          stagger: 0.15,
          ease: 'expo.out',
        },
        '-=1'
      );

      // Subheading fade in
      entranceTl.fromTo(
        subheading,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.6'
      );

      // Scroll hint
      entranceTl.fromTo(
        scrollHint,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out' },
        '-=0.4'
      );

      // Continuous scroll hint animation
      gsap.to(scrollHint, {
        y: '+=10',
        duration: 1.5,
        repeat: -1,
        yoyo: true,
        ease: 'power1.inOut',
      });

      // Scroll-triggered exit animation
      // Only triggers when user scrolls past 50% of the pinned section
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%', // Shorter pin duration
          pin: true,
          scrub: 0.8,
          onLeaveBack: () => {
            // Reset all content when scrolling back to top
            gsap.to(lines, {
              opacity: 1,
              y: 0,
              scale: 1,
              duration: 0.4,
              stagger: 0.05,
            });
            gsap.to(subheading, {
              opacity: 1,
              y: 0,
              duration: 0.4,
            });
            gsap.to(scrollHint, {
              opacity: 1,
              y: 0,
              duration: 0.4,
            });
            gsap.to(canvasContainer, {
              opacity: 1,
              scale: 1,
              duration: 0.4,
            });
          },
        },
      });

      // Phase 1: SETTLE (0% - 50%) - Content stays fully visible
      // No animation here - content is static

      // Phase 2: EXIT (50% - 100%) - Fade out starts only after 50% scroll
      scrollTl.fromTo(
        lines,
        { opacity: 1, y: 0, scale: 1 },
        {
          opacity: 0,
          y: -80,
          scale: 0.9,
          stagger: 0.05,
          ease: 'power2.in',
        },
        0.5 // Start at 50% of scroll
      );

      scrollTl.fromTo(
        subheading,
        { opacity: 1, y: 0 },
        {
          opacity: 0,
          y: -40,
          ease: 'power2.in',
        },
        0.5
      );

      scrollTl.fromTo(
        scrollHint,
        { opacity: 1 },
        {
          opacity: 0,
          ease: 'power2.in',
        },
        0.45
      );

      scrollTl.fromTo(
        canvasContainer,
        { opacity: 1, scale: 1 },
        {
          opacity: 0,
          scale: 1.3,
          ease: 'power2.in',
        },
        0.5
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="section-pinned flex items-center justify-center relative z-10"
    >
      {/* 3D Canvas Background */}
      <div
        ref={canvasContainerRef}
        className="absolute inset-0 z-0"
        style={{ opacity: 0 }}
      >
        <Canvas
          camera={{ position: [0, 0, 8], fov: 50 }}
          dpr={[1, 2]}
          gl={{ antialias: true, alpha: true }}
        >
          <FloatingShapes />
        </Canvas>
      </div>

      {/* Content */}
      <div ref={contentWrapperRef} className="relative z-10 text-center px-4">
        <div ref={headingRef} className="overflow-hidden" style={{ perspective: '1000px' }}>
          <h1 className="text-[12vw] md:text-[10vw] lg:text-[8vw] font-bold leading-[0.9] tracking-tighter">
            <span
              className="hero-line block text-gradient will-change-transform"
              style={{ opacity: 0, transformOrigin: 'center bottom' }}
            >
              CREATIVE
            </span>
            <span
              className="hero-line block text-white will-change-transform"
              style={{ opacity: 0, transformOrigin: 'center bottom' }}
            >
              DEVELOPER
            </span>
          </h1>
        </div>

        <div
          ref={subheadingRef}
          className="mt-8 md:mt-12"
          style={{ opacity: 0 }}
        >
          <p className="text-lg md:text-xl text-white/60 font-light tracking-wide">
            Alex Morgan <span className="mx-3 text-cyan">/</span> Portfolio 24
          </p>
        </div>

        <div
          ref={scrollHintRef}
          className="absolute bottom-12 left-1/2 -translate-x-1/2"
          style={{ opacity: 0 }}
        >
          <p className="text-xs uppercase tracking-[0.3em] text-white/40">
            Scroll to Explore
          </p>
          <div className="mt-3 w-px h-8 bg-gradient-to-b from-cyan to-transparent mx-auto" />
        </div>
      </div>
    </section>
  );
}

export default Hero;
