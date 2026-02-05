import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';

gsap.registerPlugin(ScrollTrigger);

// 3D Abstract Sculpture
function AbstractSculpture() {
  const meshRef = useRef<THREE.Mesh>(null);
  const meshRef2 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.15;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
    if (meshRef2.current) {
      meshRef2.current.rotation.x = -state.clock.elapsedTime * 0.1;
      meshRef2.current.rotation.z = state.clock.elapsedTime * 0.15;
    }
  });

  return (
    <group>
      {/* Main distorted sphere */}
      <mesh ref={meshRef} position={[0, 0, 0]}>
        <sphereGeometry args={[1.8, 64, 64]} />
        <MeshDistortMaterial
          color="#D4AF37"
          emissive="#8B6914"
          emissiveIntensity={0.2}
          roughness={0.3}
          metalness={0.9}
          distort={0.4}
          speed={2}
        />
      </mesh>

      {/* Secondary wireframe sphere */}
      <mesh ref={meshRef2} position={[0, 0, 0]}>
        <icosahedronGeometry args={[2.2, 2]} />
        <meshBasicMaterial
          color="#00F0FF"
          wireframe
          transparent
          opacity={0.15}
        />
      </mesh>

      {/* Lighting */}
      <ambientLight intensity={0.4} />
      <pointLight position={[5, 5, 5]} intensity={1} color="#FFD700" />
      <pointLight position={[-5, -5, 5]} intensity={0.5} color="#00F0FF" />
      <pointLight position={[0, 5, -5]} intensity={0.3} color="#FF6B6B" />
    </group>
  );
}

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const paragraphRef = useRef<HTMLParagraphElement>(null);
  const canvasRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const paragraph = paragraphRef.current;
    const canvas = canvasRef.current;
    const stats = statsRef.current;

    if (!section || !heading || !paragraph || !canvas || !stats) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        heading,
        {
          opacity: 0,
          x: -80,
          rotateY: 15,
        },
        {
          opacity: 1,
          x: 0,
          rotateY: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Paragraph reveal with word stagger
      const words = paragraph.querySelectorAll('.word');
      gsap.fromTo(
        words,
        {
          opacity: 0,
          y: 30,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.03,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: paragraph,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // 3D Canvas reveal
      gsap.fromTo(
        canvas,
        {
          opacity: 0,
          scale: 0.8,
          rotateY: -30,
        },
        {
          opacity: 1,
          scale: 1,
          rotateY: 0,
          duration: 1.2,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 60%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Stats counter animation
      const statNumbers = stats.querySelectorAll('.stat-number');
      statNumbers.forEach((stat) => {
        const target = parseInt(stat.getAttribute('data-target') || '0');
        gsap.fromTo(
          stat,
          { innerText: 0 },
          {
            innerText: target,
            duration: 2,
            ease: 'power2.out',
            snap: { innerText: 1 },
            scrollTrigger: {
              trigger: stats,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });

      // Stats items stagger
      const statItems = stats.querySelectorAll('.stat-item');
      gsap.fromTo(
        statItems,
        {
          opacity: 0,
          y: 40,
        },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.15,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stats,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Split text into words
  const splitText = (text: string) => {
    return text.split(' ').map((word, i) => (
      <span key={i} className="word inline-block mr-[0.3em]">
        {word}
      </span>
    ));
  };

  return (
    <section
      ref={sectionRef}
      className="section min-h-screen flex items-center py-20 md:py-32 relative z-20 bg-[#050A14]"
    >
      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left: Text Content */}
          <div className="order-2 lg:order-1">
            <h2
              ref={headingRef}
              className="text-5xl md:text-6xl lg:text-7xl font-bold mb-8 text-white"
              style={{ opacity: 0 }}
            >
              ABOUT{' '}
              <span className="text-gradient">ME</span>
            </h2>

            <p
              ref={paragraphRef}
              className="text-lg md:text-xl text-white/70 leading-relaxed mb-12"
            >
              {splitText(
                'I bridge the gap between design and engineering. With 5+ years of experience, I build immersive web experiences that tell stories. My toolkit includes React, Three.js, and a passion for clean code.'
              )}
            </p>

            {/* Stats */}
            <div
              ref={statsRef}
              className="grid grid-cols-3 gap-6 md:gap-10"
            >
              <div className="stat-item" style={{ opacity: 0 }}>
                <div className="text-3xl md:text-4xl font-bold text-cyan mb-1">
                  <span className="stat-number" data-target="5">0</span>+
                </div>
                <div className="text-xs md:text-sm text-white/50 uppercase tracking-wider">
                  Years Exp
                </div>
              </div>
              <div className="stat-item" style={{ opacity: 0 }}>
                <div className="text-3xl md:text-4xl font-bold text-cyan mb-1">
                  <span className="stat-number" data-target="50">0</span>+
                </div>
                <div className="text-xs md:text-sm text-white/50 uppercase tracking-wider">
                  Projects
                </div>
              </div>
              <div className="stat-item" style={{ opacity: 0 }}>
                <div className="text-3xl md:text-4xl font-bold text-cyan mb-1">
                  <span className="stat-number" data-target="30">0</span>+
                </div>
                <div className="text-xs md:text-sm text-white/50 uppercase tracking-wider">
                  Clients
                </div>
              </div>
            </div>
          </div>

          {/* Right: 3D Sculpture */}
          <div
            ref={canvasRef}
            className="order-1 lg:order-2 h-[300px] md:h-[400px] lg:h-[500px]"
            style={{ opacity: 0 }}
          >
            <Canvas
              camera={{ position: [0, 0, 6], fov: 50 }}
              dpr={[1, 2]}
              gl={{ antialias: true, alpha: true }}
            >
              <AbstractSculpture />
            </Canvas>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
