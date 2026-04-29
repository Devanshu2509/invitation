import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const FloralDivider = () => (
  <svg width="120" height="24" viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto my-4 opacity-80 text-[#D4AF37]">
    <path d="M60 12C55 12 50 8 50 4C50 16 40 12 35 12C45 12 50 16 50 20C50 10 55 12 60 12ZM60 12C65 12 70 8 70 4C70 16 80 12 85 12C75 12 70 16 70 20C70 10 65 12 60 12Z" fill="currentColor"/>
    <circle cx="60" cy="12" r="3" fill="currentColor"/>
    <path d="M10 12L30 12" stroke="currentColor" strokeWidth="0.5"/>
    <path d="M90 12L110 12" stroke="currentColor" strokeWidth="0.5"/>
  </svg>
);

export default function Hero({ data }) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.from('.hero-bg', { 
      scale: 1.15, 
      duration: 3,
      ease: 'power2.out'
    })
    .from('.hero-reveal', { 
      y: 40, 
      opacity: 0, 
      duration: 1.2, 
      stagger: 0.15,
    }, "-=2.5");

    gsap.to('.hero-bg', {
      yPercent: 15,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: true,
      }
    });

    gsap.to(textRef.current, {
      yPercent: -30,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: 'center top',
        scrub: true,
      }
    });

  }, { scope: containerRef });

  return (
    // Changed bg color to a deep espresso brown to match the dark theme perfectly
    <section ref={containerRef} className="relative h-[100dvh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#1A0B0B]">
      
      {/* Background Image with Dark Vignette */}
      <div className="absolute -top-[10%] left-0 w-full h-[120%] hero-bg will-change-transform">
        <img 
          src={data.heroImage} 
          alt="Royal Wedding" 
          className="w-full h-full object-cover object-top opacity-85"
        />
        
        {/* REPLACED WHITE GLOW WITH DARK VIGNETTE: 
            This radial gradient keeps the center clear but burns the edges to black/dark brown [web:92].
            The linear gradient below it adds a smooth fade to black at the very bottom. */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_10%,_rgba(26,11,11,0.8)_100%)]"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#1A0B0B] via-transparent to-black/60"></div>
      </div>

      {/* Top Decorative Arch */}
      <div className="absolute top-0 left-0 w-full h-32 md:h-48 z-10 pointer-events-none opacity-60">
         <svg viewBox="0 0 1440 320" className="w-full h-full object-cover object-top text-[#D4AF37] drop-shadow-md">
           <path fill="currentColor" fillOpacity="0.2" d="M0,0 L1440,0 L1440,30 C1380,80 1300,80 1240,30 C1180,80 1100,80 1040,30 C980,80 900,80 840,30 C780,80 700,80 640,30 C580,80 500,80 440,30 C380,80 300,80 240,30 C180,80 100,80 40,30 L0,30 Z"></path>
           <path fill="none" stroke="currentColor" strokeWidth="2" d="M0,30 C60,80 140,80 200,30 C260,80 340,80 400,30 C460,80 540,80 600,30 C660,80 740,80 800,30 C860,80 940,80 1000,30 C1060,80 1140,80 1200,30 C1260,80 1340,80 1400,30 L1440,30"></path>
         </svg>
      </div>

      {/* The Text Block */}
      <div ref={textRef} className="relative z-20 text-center px-6 w-full max-w-[90%] md:max-w-2xl mt-12 will-change-transform">
        
        <p className="hero-reveal text-[#D4AF37] tracking-[0.25em] uppercase text-[10px] md:text-sm font-sans font-medium mb-3 shadow-black drop-shadow-md">
          You are invited to celebrate
        </p>

        {/* Names */}
        <h1 className="font-serif text-[#FEF8F6] drop-shadow-[0_4px_8px_rgba(0,0,0,0.8)]">
          <div className="hero-reveal text-5xl md:text-7xl leading-[1.1] pb-1">
            {data.bride}
          </div>
          
          <div className="hero-reveal flex items-center justify-center py-2">
            <FloralDivider />
          </div>
          
          <div className="hero-reveal text-5xl md:text-7xl leading-[1.1]">
            {data.groom}
          </div>
        </h1>

        {/* Date Row */}
        <div className="hero-reveal mt-10 flex flex-col items-center">
           <p className="text-[#D4AF37] font-serif italic text-lg md:text-xl mb-2 drop-shadow-md">
             Save the Date
           </p>
           <div className="border-y border-[#D4AF37]/40 py-2 px-8 bg-black/40 backdrop-blur-md rounded-sm">
             <p className="text-[#FEF8F6] tracking-[0.2em] text-sm md:text-base font-medium uppercase drop-shadow-md">
               {data.date}
             </p>
           </div>
        </div>

      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-[#D4AF37] z-30 flex flex-col items-center">
        <div className="w-[1px] h-12 md:h-16 bg-white/20 relative overflow-hidden rounded-full">
          <div className="absolute top-0 left-0 w-full h-1/2 bg-[#D4AF37] animate-[scroll-down_1.5s_ease-in-out_infinite]"></div>
        </div>
      </div>

    </section>
  );
}