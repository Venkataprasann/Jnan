import { useEffect, useRef } from 'react';
import './ScrollHUD.css';

export default function ScrollHUD() {
  const barRef = useRef(null);
  const glowRef = useRef(null);

  useEffect(() => {
    const updateScroll = () => {
      if (!barRef.current) return;
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      barRef.current.style.transform = `scaleX(${pct / 100})`;
    };

    updateScroll();
    window.addEventListener('scroll', updateScroll, { passive: true });
    window.addEventListener('resize', updateScroll, { passive: true });

    const canHover =
      typeof window !== 'undefined' &&
      window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    let raf = 0;
    let targetX = -500;
    let targetY = -500;

    const handleMove = (e) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!raf && glowRef.current) {
        raf = requestAnimationFrame(() => {
          if (glowRef.current) {
            glowRef.current.style.transform = `translate3d(${targetX - 180}px, ${targetY - 180}px, 0)`;
            glowRef.current.style.opacity = '1';
          }
          raf = 0;
        });
      }
    };

    const handleLeave = () => {
      if (glowRef.current) glowRef.current.style.opacity = '0';
    };

    if (canHover) {
      window.addEventListener('mousemove', handleMove, { passive: true });
      document.addEventListener('mouseleave', handleLeave);
    }

    return () => {
      window.removeEventListener('scroll', updateScroll);
      window.removeEventListener('resize', updateScroll);
      if (canHover) {
        window.removeEventListener('mousemove', handleMove);
        document.removeEventListener('mouseleave', handleLeave);
      }
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      <div className="scroll-rail" aria-hidden="true">
        <div ref={barRef} className="scroll-rail__fill" />
      </div>
      <div ref={glowRef} className="cursor-aura" aria-hidden="true" />
    </>
  );
}
