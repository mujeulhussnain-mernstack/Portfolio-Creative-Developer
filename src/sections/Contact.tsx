import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Github, Linkedin, Twitter, Mail, ArrowUpRight, Send } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const socialsRef = useRef<HTMLDivElement>(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const heading = headingRef.current;
    const cta = ctaRef.current;
    const form = formRef.current;
    const socials = socialsRef.current;

    if (!section || !heading || !cta || !form || !socials) return;

    const ctx = gsap.context(() => {
      // Heading reveal
      gsap.fromTo(
        heading.children,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // CTA button reveal
      gsap.fromTo(
        cta,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 0.8,
          ease: 'back.out(1.5)',
          scrollTrigger: {
            trigger: cta,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Form reveal
      gsap.fromTo(
        form,
        { opacity: 0, x: 50 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: form,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Socials reveal
      gsap.fromTo(
        socials.children,
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          stagger: 0.1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: socials,
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  // CTA hover animation
  useEffect(() => {
    const cta = ctaRef.current;
    if (!cta) return;

    const handleMouseEnter = () => {
      gsap.to(cta, {
        scale: 1.05,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    const handleMouseLeave = () => {
      gsap.to(cta, {
        scale: 1,
        duration: 0.3,
        ease: 'power2.out',
      });
    };

    cta.addEventListener('mouseenter', handleMouseEnter);
    cta.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      cta.removeEventListener('mouseenter', handleMouseEnter);
      cta.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setSubmitted(true);
    setFormData({ name: '', email: '', message: '' });

    // Reset submitted state after 3 seconds
    setTimeout(() => setSubmitted(false), 3000);
  };

  const socialLinks = [
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Mail, href: 'mailto:hello@alexmorgan.dev', label: 'Email' },
  ];

  return (
    <section
      ref={sectionRef}
      className="section min-h-screen flex items-center py-20 md:py-32 relative z-50 bg-[#050A14]"
    >
      {/* Background Particles Effect */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 4}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center">
          {/* Left: CTA */}
          <div className="space-y-10">
            <div ref={headingRef}>
              <p
                className="text-cyan text-sm uppercase tracking-[0.3em] mb-4"
                style={{ opacity: 0 }}
              >
                Get In Touch
              </p>
              <h2
                className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6"
                style={{ opacity: 0 }}
              >
                READY TO{' '}
                <span className="text-gradient">START?</span>
              </h2>
              <p
                className="text-lg text-white/60 max-w-md"
                style={{ opacity: 0 }}
              >
                Have a project in mind? Let&apos;s create something amazing
                together.
              </p>
            </div>

            {/* Big CTA Button */}
            <a
              ref={ctaRef}
              href="mailto:hello@alexmorgan.dev"
              className="inline-flex items-center gap-4 group"
              style={{ opacity: 0 }}
              data-cursor-hover
              data-cursor-text="EMAIL"
              data-cursor-scale="2"
            >
              <span className="text-6xl md:text-7xl lg:text-8xl font-bold text-white group-hover:text-cyan transition-colors duration-300">
                LET&apos;S TALK
              </span>
              <ArrowUpRight className="w-12 h-12 md:w-16 md:h-16 text-cyan transform group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform duration-300" />
            </a>

            {/* Email */}
            <div className="pt-8">
              <a
                href="mailto:hello@alexmorgan.dev"
                className="text-xl md:text-2xl text-white/60 hover:text-cyan transition-colors duration-300 flex items-center gap-3"
                data-cursor-hover
                data-cursor-scale="1.2"
              >
                <Mail className="w-5 h-5" />
                hello@alexmorgan.dev
              </a>
            </div>

            {/* Social Links */}
            <div ref={socialsRef} className="flex gap-4 pt-4">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/60 hover:border-cyan hover:text-cyan hover:bg-cyan/10 transition-all duration-300"
                  aria-label={social.label}
                  data-cursor-hover
                  data-cursor-scale="1.3"
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="relative">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="space-y-6 bg-white/5 backdrop-blur-sm rounded-3xl p-8 md:p-10 border border-white/10"
              style={{ opacity: 0 }}
            >
              <h3 className="text-2xl font-bold text-white mb-6">
                Send a Message
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan transition-colors duration-300"
                    placeholder="Your name"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan transition-colors duration-300"
                    placeholder="your@email.com"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm text-white/60 mb-2">
                    Message
                  </label>
                  <textarea
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    rows={4}
                    className="w-full px-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-white/30 focus:outline-none focus:border-cyan transition-colors duration-300 resize-none"
                    placeholder="Tell me about your project..."
                    required
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting || submitted}
                className={`w-full py-4 rounded-xl font-medium flex items-center justify-center gap-2 transition-all duration-300 ${
                  submitted
                    ? 'bg-green-500 text-white'
                    : 'bg-cyan text-[#050A14] hover:bg-white'
                }`}
                data-cursor-hover
                data-cursor-scale="1.1"
              >
                {isSubmitting ? (
                  <div className="w-5 h-5 border-2 border-[#050A14]/30 border-t-[#050A14] rounded-full animate-spin" />
                ) : submitted ? (
                  <>Message Sent!</>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Send Message
                  </>
                )}
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-32 pt-8 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-white/40 text-sm">
              © 2024 Alex Morgan. All rights reserved.
            </p>
            <p className="text-white/40 text-sm">
              Crafted with{' '}
              <span className="text-cyan">React</span> +{' '}
              <span className="text-cyan">Three.js</span> +{' '}
              <span className="text-cyan">GSAP</span>
            </p>
          </div>
        </footer>
      </div>

      {/* CSS for floating animation */}
      <style>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0) scale(1);
            opacity: 0.3;
          }
          50% {
            transform: translateY(-20px) scale(1.2);
            opacity: 0.6;
          }
        }
      `}</style>
    </section>
  );
}

export default Contact;
