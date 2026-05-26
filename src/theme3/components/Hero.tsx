import { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

export default function Hero({ props }: any) {
  const containerRef = useRef(null);
  const title = props?.title || "A Night of Celebration";
  const subtitle = props?.subtitle || "JOIN US FOR THE RECEPTION OF";
  const date = props?.date || "October 25th, 2026";

  useBuilderSafeGSAP(
    () => {
      // Entrance animations
      gsap.from(".hero-content", {
        opacity: 0,
        y: 30,
        duration: 1.5,
        ease: "power2.out",
        delay: 0.5
      });
      
      gsap.from(".hero-line", {
        scaleX: 0,
        duration: 2,
        ease: "power3.inOut",
        delay: 1
      });
    },
    undefined, // No scroll triggers for hero usually
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-[var(--theme-background)]">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
           style={{ 
             backgroundImage: 'radial-gradient(circle, var(--theme-secondary) 1px, transparent 1px)',
             backgroundSize: '40px 40px'
           }}>
      </div>

      <div className="hero-content relative z-10 text-center px-6">
        <p className="text-[var(--theme-secondary)] tracking-[0.5em] text-[10px] md:text-xs uppercase mb-8 font-light">
          {subtitle}
        </p>
        
        <div className="hero-line w-24 h-[1px] bg-[var(--theme-secondary)]/30 mx-auto mb-10"></div>
        
        <h1 className="text-5xl md:text-8xl font-serif text-[var(--theme-primary)] mb-10 font-light leading-tight tracking-tight">
          {title}
        </h1>
        
        <div className="hero-line w-24 h-[1px] bg-[var(--theme-secondary)]/30 mx-auto mb-10"></div>

        <p className="text-[var(--theme-secondary)] font-serif italic text-lg md:text-2xl font-light">
          {date}
        </p>
      </div>

      {/* Decorative Corner Ornaments */}
      <div className="absolute top-12 left-12 w-24 h-24 border-t-[1px] border-l-[1px] border-[var(--theme-secondary)]/20"></div>
      <div className="absolute bottom-12 right-12 w-24 h-24 border-b-[1px] border-r-[1px] border-[var(--theme-secondary)]/20"></div>
    </section>
  );
}
