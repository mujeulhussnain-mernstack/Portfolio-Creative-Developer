import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

interface CursorState {
  isHovering: boolean;
  hoverText: string;
  scale: number;
}

export function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorDotRef = useRef<HTMLDivElement>(null);
  const [cursorState, setCursorState] = useState<CursorState>({
    isHovering: false,
    hoverText: '',
    scale: 1,
  });
  
  const mousePos = useRef({ x: 0, y: 0 });
  const cursorPos = useRef({ x: 0, y: 0 });
  const dotPos = useRef({ x: 0, y: 0 });
  const rafId = useRef<number | undefined>(undefined);

  useEffect(() => {
    // Check if touch device
    const isTouchDevice = window.matchMedia('(hover: none) or (pointer: coarse)').matches;
    if (isTouchDevice) return;

    const handleMouseMove = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseEnter = () => {
      gsap.to([cursorRef.current, cursorDotRef.current], {
        opacity: 1,
        duration: 0.3,
      });
    };

    const handleMouseLeave = () => {
      gsap.to([cursorRef.current, cursorDotRef.current], {
        opacity: 0,
        duration: 0.3,
      });
    };

    // Animation loop with different lerp values for smooth follow
    const animate = () => {
      // Outer ring - high inertia (smooth follow)
      cursorPos.current.x += (mousePos.current.x - cursorPos.current.x) * 0.12;
      cursorPos.current.y += (mousePos.current.y - cursorPos.current.y) * 0.12;
      
      // Inner dot - low inertia (snappy follow)
      dotPos.current.x += (mousePos.current.x - dotPos.current.x) * 0.35;
      dotPos.current.y += (mousePos.current.y - dotPos.current.y) * 0.35;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${cursorPos.current.x}px, ${cursorPos.current.y}px, 0) translate(-50%, -50%) scale(${cursorState.isHovering ? cursorState.scale : 1})`;
      }
      
      if (cursorDotRef.current) {
        cursorDotRef.current.style.transform = `translate3d(${dotPos.current.x}px, ${dotPos.current.y}px, 0) translate(-50%, -50%)`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    // Add event listeners
    document.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseenter', handleMouseEnter);
    document.addEventListener('mouseleave', handleMouseLeave);
    
    // Start animation loop
    rafId.current = requestAnimationFrame(animate);

    // Setup hover detection for interactive elements
    const setupHoverListeners = () => {
      const interactiveElements = document.querySelectorAll('a, button, [data-cursor-hover], .project-card, .skill-tag');
      
      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', () => {
          const hoverText = el.getAttribute('data-cursor-text') || '';
          const scale = parseFloat(el.getAttribute('data-cursor-scale') || '1.5');
          
          setCursorState({
            isHovering: true,
            hoverText,
            scale,
          });
        });
        
        el.addEventListener('mouseleave', () => {
          setCursorState({
            isHovering: false,
            hoverText: '',
            scale: 1,
          });
        });
      });
    };

    // Setup hover listeners after a short delay to ensure DOM is ready
    const timeoutId = setTimeout(setupHoverListeners, 500);

    // Re-setup listeners when DOM changes
    const observer = new MutationObserver(() => {
      setupHoverListeners();
    });
    
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseenter', handleMouseEnter);
      document.removeEventListener('mouseleave', handleMouseLeave);
      if (rafId.current) cancelAnimationFrame(rafId.current);
      clearTimeout(timeoutId);
      observer.disconnect();
    };
  }, [cursorState.isHovering, cursorState.scale]);

  // Don't render on touch devices
  if (typeof window !== 'undefined' && window.matchMedia('(hover: none) or (pointer: coarse)').matches) {
    return null;
  }

  return (
    <>
      {/* Outer Ring */}
      <div
        ref={cursorRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] opacity-0"
        style={{ mixBlendMode: 'difference' }}
      >
        <div
          className={`relative flex items-center justify-center rounded-full border transition-all duration-300 ${
            cursorState.isHovering
              ? 'w-20 h-20 border-cyan bg-cyan/10'
              : 'w-10 h-10 border-white/50'
          }`}
        >
          {cursorState.hoverText && (
            <span className="text-xs font-medium text-white uppercase tracking-wider">
              {cursorState.hoverText}
            </span>
          )}
        </div>
      </div>

      {/* Inner Dot */}
      <div
        ref={cursorDotRef}
        className="custom-cursor fixed top-0 left-0 pointer-events-none z-[9999] opacity-0"
      >
        <div
          className={`rounded-full bg-cyan transition-all duration-200 ${
            cursorState.isHovering ? 'w-1 h-1 opacity-0' : 'w-2 h-2'
          }`}
          style={{ backgroundColor: '#00F0FF' }}
        />
      </div>
    </>
  );
}

export default CustomCursor;
