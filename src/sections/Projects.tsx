import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ExternalLink, Github } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  github?: string;
  live?: string;
}

const projects: Project[] = [
  {
    id: 'project1',
    number: '01',
    title: 'AURORA FINANCE',
    description:
      'A high-frequency trading dashboard visualizing market data in real-time. Features custom WebGL charts and a cyberpunk aesthetic.',
    tags: ['REACT', 'WEBGL', 'D3.JS'],
    image:
      'https://images.unsplash.com/photo-1642790106117-e829e14a795f?w=1200&q=80',
    github: '#',
    live: '#',
  },
  {
    id: 'project2',
    number: '02',
    title: 'NEON STREAM',
    description:
      'An audio-reactive web application that generates visual art based on user-uploaded tracks.',
    tags: ['TYPESCRIPT', 'WEB AUDIO', 'CANVAS'],
    image:
      'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&q=80',
    github: '#',
    live: '#',
  },
  {
    id: 'project3',
    number: '03',
    title: 'VOXEL WORLD',
    description:
      'A multiplayer voxel engine running entirely in the browser. Optimized for performance with instanced mesh rendering.',
    tags: ['BABYLON.JS', 'NODE.JS', 'SOCKET.IO'],
    image:
      'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1200&q=80',
    github: '#',
    live: '#',
  },
];

function ProjectCard({
  project,
  index,
}: {
  project: Project;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const card = cardRef.current;
    const image = imageRef.current;
    const content = contentRef.current;
    const number = numberRef.current;

    if (!card || !image || !content || !number) return;

    const ctx = gsap.context(() => {
      const isEven = index % 2 === 1;
      const enterX = isEven ? '100%' : '-100%';
      const exitX = isEven ? '-100%' : '100%';

      // Create scroll timeline
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: card,
          start: 'top top',
          end: '+=150%',
          pin: true,
          scrub: 0.5,
          snap: {
            snapTo: (progress) => {
              if (progress < 0.3) return 0.3;
              if (progress > 0.7) return 1;
              return 0.5;
            },
            duration: { min: 0.2, max: 0.4 },
            ease: 'power2.inOut',
          },
        },
      });

      // ENTRANCE (0% - 30%)
      scrollTl.fromTo(
        card,
        { x: enterX, opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        image,
        { scale: 1.2, opacity: 0 },
        { scale: 1, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(
        content.children,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, ease: 'none' },
        0.1
      );

      scrollTl.fromTo(
        number,
        { scale: 0.8, opacity: 0 },
        { scale: 1, opacity: 0.1, ease: 'none' },
        0.05
      );

      // SETTLE (30% - 70%) - Hold position

      // EXIT (70% - 100%)
      scrollTl.to(
        card,
        { x: exitX, opacity: 0, ease: 'power2.in' },
        0.7
      );

      scrollTl.to(
        image,
        { scale: 0.9, opacity: 0, ease: 'power2.in' },
        0.7
      );
    }, card);

    return () => ctx.revert();
  }, [index]);

  const isEven = index % 2 === 1;

  return (
    <div
      ref={cardRef}
      className="section-pinned flex items-center justify-center"
      style={{ opacity: 0 }}
    >
      {/* Background Number */}
      <div
        ref={numberRef}
        className="absolute text-[30vw] font-bold text-white/[0.03] select-none pointer-events-none z-0"
        style={{ opacity: 0 }}
      >
        {project.number}
      </div>

      {/* Diagonal Line */}
      <div
        className={`absolute top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-cyan/30 to-transparent z-10 hidden lg:block ${
          isEven ? 'right-[45%]' : 'left-[45%]'
        }`}
        style={{
          transform: isEven ? 'rotate(15deg)' : 'rotate(-15deg)',
          transformOrigin: 'center',
        }}
      />

      {/* Content Container */}
      <div
        className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center ${
          isEven ? 'lg:flex-row-reverse' : ''
        }`}
      >
        {/* Image Side */}
        <div
          ref={imageRef}
          className={`relative aspect-[4/3] rounded-2xl overflow-hidden group ${
            isEven ? 'lg:order-1' : 'lg:order-2'
          }`}
          style={{ opacity: 0 }}
          data-cursor-hover
          data-cursor-text="VIEW"
          data-cursor-scale="2"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-cyan/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10" />
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          {/* Overlay gradient */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050A14]/60 via-transparent to-transparent" />
        </div>

        {/* Content Side */}
        <div
          ref={contentRef}
          className={`space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}
        >
          {/* Project Number */}
          <div className="text-6xl md:text-7xl font-bold text-cyan/20">
            {project.number}
          </div>

          {/* Title */}
          <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-lg text-white/60 leading-relaxed max-w-lg">
            {project.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-4 py-2 text-xs font-medium uppercase tracking-wider border border-white/20 rounded-full text-white/70 hover:border-cyan hover:text-cyan transition-colors duration-300"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-4">
            {project.github && (
              <a
                href={project.github}
                className="flex items-center gap-2 px-6 py-3 border border-white/20 rounded-full text-white/70 hover:border-cyan hover:text-cyan hover:bg-cyan/10 transition-all duration-300"
                data-cursor-hover
                data-cursor-scale="1.3"
              >
                <Github className="w-4 h-4" />
                <span className="text-sm">Code</span>
              </a>
            )}
            {project.live && (
              <a
                href={project.live}
                className="flex items-center gap-2 px-6 py-3 bg-cyan text-[#050A14] rounded-full font-medium hover:bg-white transition-colors duration-300"
                data-cursor-hover
                data-cursor-scale="1.3"
              >
                <ExternalLink className="w-4 h-4" />
                <span className="text-sm">Live Demo</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;

    gsap.fromTo(
      header,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: header,
          start: 'top 80%',
          toggleActions: 'play none none reverse',
        },
      }
    );
  }, []);

  return (
    <section ref={sectionRef} className="relative z-30 bg-[#050A14]">
      {/* Section Header */}
      <div ref={headerRef} className="py-20 md:py-32 px-4" style={{ opacity: 0 }}>
        <div className="max-w-7xl mx-auto">
          <p className="text-cyan text-sm uppercase tracking-[0.3em] mb-4">
            Selected Works
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white">
            FEATURED{' '}
            <span className="text-gradient">PROJECTS</span>
          </h2>
        </div>
      </div>

      {/* Project Cards */}
      <div className="relative">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
