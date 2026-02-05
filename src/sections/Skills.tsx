import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface Skill {
  name: string;
  level: number;
  category: 'frontend' | 'backend' | 'tools' | 'design';
}

const skills: Skill[] = [
  { name: 'JavaScript', level: 95, category: 'frontend' },
  { name: 'TypeScript', level: 90, category: 'frontend' },
  { name: 'React', level: 95, category: 'frontend' },
  { name: 'Next.js', level: 85, category: 'frontend' },
  { name: 'Three.js', level: 80, category: 'frontend' },
  { name: 'GSAP', level: 90, category: 'frontend' },
  { name: 'Tailwind CSS', level: 95, category: 'frontend' },
  { name: 'Node.js', level: 85, category: 'backend' },
  { name: 'GraphQL', level: 75, category: 'backend' },
  { name: 'PostgreSQL', level: 70, category: 'backend' },
  { name: 'MongoDB', level: 75, category: 'backend' },
  { name: 'Git', level: 90, category: 'tools' },
  { name: 'Docker', level: 70, category: 'tools' },
  { name: 'Figma', level: 80, category: 'design' },
  { name: 'Blender', level: 60, category: 'design' },
];

const categories = [
  { id: 'all', label: 'All' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'backend', label: 'Backend' },
  { id: 'tools', label: 'Tools' },
  { id: 'design', label: 'Design' },
];

function SkillTag({
  skill,
  index,
}: {
  skill: Skill;
  index: number;
}) {
  const tagRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const tag = tagRef.current;
    if (!tag) return;

    // Floating animation with different delays
    const floatDuration = 2 + Math.random() * 2;
    const floatDelay = index * 0.1;

    gsap.to(tag, {
      y: '-=10',
      duration: floatDuration,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
      delay: floatDelay,
    });

    return () => {
      gsap.killTweensOf(tag);
    };
  }, [index]);

  return (
    <div
      ref={tagRef}
      className={`skill-tag relative px-6 py-3 rounded-full border cursor-pointer transition-all duration-300 ${
        isHovered
          ? 'bg-cyan border-cyan text-[#050A14] scale-110'
          : 'bg-transparent border-white/20 text-white/80 hover:border-cyan/50'
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      data-cursor-hover
      data-cursor-scale="1.2"
    >
      <span className="text-sm font-medium uppercase tracking-wider">
        {skill.name}
      </span>

      {/* Level indicator on hover */}
      {isHovered && (
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-12 h-1 bg-[#050A14]/30 rounded-full overflow-hidden">
          <div
            className="h-full bg-[#050A14] rounded-full"
            style={{ width: `${skill.level}%` }}
          />
        </div>
      )}
    </div>
  );
}

export function Skills() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const tagsContainerRef = useRef<HTMLDivElement>(null);
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const glow = glowRef.current;
    const tagsContainer = tagsContainerRef.current;

    if (!section || !heading || !glow || !tagsContainer) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        heading,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Glow pulse animation
      gsap.to(glow, {
        scale: 1.2,
        opacity: 0.6,
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Tags container reveal
      gsap.fromTo(
        tagsContainer,
        { opacity: 0 },
        {
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: tagsContainer,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // Animate tags when category changes
  useEffect(() => {
    const tags = tagsContainerRef.current?.querySelectorAll('.skill-tag');
    if (!tags) return;

    gsap.fromTo(
      tags,
      { opacity: 0, scale: 0.8, y: 20 },
      {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 0.4,
        stagger: 0.03,
        ease: 'back.out(1.5)',
      }
    );
  }, [activeCategory]);

  return (
    <section
      ref={sectionRef}
      className="section min-h-screen flex items-center py-20 md:py-32 relative z-40 bg-[#050A14] overflow-hidden"
    >
      {/* Background Glow */}
      <div
        ref={glowRef}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full opacity-40 pointer-events-none"
        style={{
          background:
            'radial-gradient(circle, rgba(0, 240, 255, 0.15) 0%, transparent 70%)',
        }}
      />

      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <div ref={headingRef} className="text-center mb-16" style={{ opacity: 0 }}>
          <p className="text-cyan text-sm uppercase tracking-[0.3em] mb-4">
            What I Use
          </p>
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6">
            TECH{' '}
            <span className="text-gradient">ARSENAL</span>
          </h2>
          <p className="text-lg text-white/60 max-w-2xl mx-auto">
            A curated collection of technologies and tools I use to bring ideas
            to life.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-cyan text-[#050A14]'
                  : 'bg-white/5 text-white/60 hover:bg-white/10 hover:text-white'
              }`}
              data-cursor-hover
              data-cursor-scale="1.1"
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Tags */}
        <div
          ref={tagsContainerRef}
          className="flex flex-wrap justify-center gap-4"
        >
          {filteredSkills.map((skill, index) => (
            <SkillTag key={skill.name} skill={skill} index={index} />
          ))}
        </div>

        {/* Stats Row */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          {[
            { label: 'Frontend', value: '6+' },
            { label: 'Backend', value: '4+' },
            { label: 'Tools', value: '10+' },
            { label: 'Frameworks', value: '8+' },
          ].map((stat) => (
            <div key={stat.label} className="space-y-2">
              <div className="text-3xl md:text-4xl font-bold text-cyan">
                {stat.value}
              </div>
              <div className="text-sm text-white/50 uppercase tracking-wider">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
