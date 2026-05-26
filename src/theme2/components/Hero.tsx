import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const ModernDivider = () => (
  <div className="flex items-center justify-center md:justify-start gap-4 my-4 md:my-6 opacity-80">
    <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-[var(--theme-text-secondary)]"></div>
    <div className="w-2 h-2 rotate-45 bg-[var(--theme-text-primary)] shadow-[0_0_8px_var(--theme-accent)]"></div>
    <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-[var(--theme-text-secondary)]"></div>
  </div>
);

export default function Hero({ config = {}, props = {} }: any) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  const bride = config?.principals?.find((p: any) => p.role === 'bride')?.firstName || 'Bride';
  const groom = config?.principals?.find((p: any) => p.role === 'groom')?.firstName || 'Groom';
  const dateStr = config?.global?.date 
    ? new Date(config.global.date).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) 
    : 'Oct 24, 2026';
  const heroImage = props.backgroundImageUrl || 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80';

  useBuilderSafeGSAP(
    // Entrance animations — always run
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.from('.hero-bg', { 
        scale: 1.08, 
        duration: 3,
        ease: 'power2.out'
      })
      .from('.hero-reveal', { 
        y: 30, 
        opacity: 0, 
        duration: 1.5, 
        stagger: 0.15,
        filter: 'blur(10px)',
      }, "-=2.5");
    },
    // Scroll-triggered — only in live mode
    () => {
      gsap.to('.hero-bg', {
        yPercent: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(textRef.current, {
        yPercent: -20,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'center top',
          scrub: true,
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-[var(--theme-background)]">
      
      <div className="absolute -top-[5%] left-0 w-full h-[110%] hero-bg will-change-transform">
        <img 
          src={heroImage} 
          alt="Reception" 
          className="w-full h-full object-cover object-center md:object-[30%_20%] opacity-80 grayscale-[20%]" 
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_5%,_var(--theme-background)_100%)] md:hidden"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[var(--theme-background)] via-[var(--theme-surface)]/60 to-transparent md:hidden"></div>
        <div className="hidden md:block absolute inset-0 bg-gradient-to-r from-transparent via-[var(--theme-background)]/70 to-[var(--theme-background)] w-full"></div>
      </div>

      <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden mix-blend-screen opacity-40 hidden md:block">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full animate-pulse"
            style={{
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              animationDuration: `${Math.random() * 3 + 2}s`,
              animationDelay: `${Math.random() * 2}s`,
              boxShadow: '0 0 10px 2px rgba(255,255,255,0.8)'
            }}
          ></div>
        ))}
      </div>

      <div 
        ref={textRef} 
        className="relative z-20 w-full max-w-[90%] md:max-w-7xl px-6 md:px-12 flex flex-col items-center md:items-end text-center md:text-left will-change-transform mt-16 md:mt-0"
      >
        <div className="md:w-[45%] flex flex-col items-center md:items-start pt-10 md:pt-0">
          <p className="hero-reveal text-[var(--theme-text-secondary)] tracking-[0.4em] uppercase text-[10px] md:text-xs font-sans font-light mb-4 md:mb-6">
            {props.subtitle || "Join Us For The Celebration"}
          </p>

          <h1 className="font-serif text-[var(--theme-text-primary)] drop-shadow-[0_0_20px_var(--theme-accent)] w-full">
            <div className="hero-reveal text-5xl md:text-7xl leading-[1.1] font-light pb-1">
              {bride}
            </div>
            
            <div className="hero-reveal w-full flex justify-center md:justify-start">
              <ModernDivider />
            </div>
            
            <div className="hero-reveal text-5xl md:text-7xl leading-[1.1] font-light pt-1">
              {groom}
            </div>
          </h1>

          <div className="hero-reveal mt-10 md:mt-12 flex flex-col items-center md:items-start">
             <p className="text-[var(--theme-text-secondary)] font-serif italic text-lg md:text-xl mb-3 md:mb-4 font-light">
               {props.title || "Save the Date"}
             </p>
             <div className="border-y md:border-y-0 md:border-l-[1px] border-[var(--theme-text-secondary)]/30 py-2 md:pl-6 bg-[var(--theme-surface)]/40 md:bg-transparent backdrop-blur-sm md:backdrop-blur-none px-8 md:px-0">
               <p className="text-[var(--theme-text-primary)] tracking-[0.3em] text-sm md:text-base font-light uppercase">
                 {dateStr}
               </p>
             </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[var(--theme-text-secondary)] z-30 flex flex-col items-center">
        <div className="w-[1px] h-16 bg-[var(--theme-surface)] relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[var(--theme-text-primary)] animate-[scroll-down_2s_ease-in-out_infinite] shadow-[0_0_8px_var(--theme-text-primary)]"></div>
        </div>
      </div>

    </section>
  );
}