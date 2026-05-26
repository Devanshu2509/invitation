import { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';
import CherryBlossoms from './CherryBlossoms';

export default function Hero({ props }: any) {
  const containerRef = useRef(null);
  const title = props?.title || "Celebrating Twenty Five";
  const subtitle = props?.subtitle || "A DAY OF JOY & LAUGHTER";
  const name = props?.name || "ADITI SHARMA";

  useBuilderSafeGSAP(
    () => {
      gsap.from(".reveal-text", {
        opacity: 0,
        x: -20,
        duration: 1.2,
        stagger: 0.2,
        ease: "power2.out"
      });
      
      gsap.from(".blob-bg", {
        scale: 0.8,
        opacity: 0,
        duration: 2,
        ease: "power3.out"
      });
    },
    undefined,
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-[var(--theme-background)]">
      <CherryBlossoms />
      
      {/* Aesthetic Modern Blobs */}
      <div className="blob-bg absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-[var(--theme-secondary)]/10 rounded-full blur-[100px]"></div>
      <div className="blob-bg absolute bottom-[-10%] left-[-10%] w-[40%] h-[40%] bg-[var(--theme-primary)]/5 rounded-full blur-[80px]"></div>

      <div className="relative z-10 text-center px-6">
        <p className="reveal-text text-[var(--theme-primary)] tracking-[0.4em] text-[10px] uppercase mb-6 font-medium opacity-60">
          {subtitle}
        </p>
        
        <h1 className="reveal-text text-6xl md:text-9xl font-serif text-[var(--theme-primary)] mb-4 font-light tracking-tighter italic">
          {title}
        </h1>

        <p className="reveal-text text-xl md:text-2xl font-sans text-[var(--theme-secondary)] tracking-[0.2em] font-light mt-8">
          FOR {name}
        </p>
        
        <div className="reveal-text mt-16">
          <div className="w-12 h-12 rounded-full border border-[var(--theme-primary)]/20 flex items-center justify-center mx-auto animate-bounce">
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className="text-[var(--theme-primary)]">
              <path d="M1 5L6 10L11 5" stroke="currentColor" strokeWidth="1" />
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
