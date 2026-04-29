import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Reusable Mandala SVG Component
const MandalaPattern = ({ className }) => (
  <svg 
    viewBox="0 0 512 512" 
    fill="currentColor" 
    className={`absolute pointer-events-none opacity-10 text-[#D4AF37] ${className}`}
  >
    <path d="M256 0c15 35 30 55 60 70-30 15-45 35-60 70-15-35-30-55-60-70 30-15 45-35 60-70zm120 40c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm-240 0c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm120 120c45 0 90 15 130 40-20 30-20 70 0 100-40 25-85 40-130 40s-90-15-130-40c20-30 20-70 0-100 40-25 85-40 130-40zm0 40c-35 0-65 20-80 50 15 30 45 50 80 50s65-20 80-50c-15-30-45-50-80-50zM40 160c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm392 0c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zM256 372c15 35 30 55 60 70-30 15-45 35-60 70-15-35-30-55-60-70 30-15 45-35 60-70zm120 40c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm-240 0c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50z" />
    <path d="M256 96a160 160 0 1 0 0 320 160 160 0 0 0 0-320zm0 280a120 120 0 1 1 0-240 120 120 0 0 1 0 240z" opacity="0.5"/>
    <path d="M256 136a120 120 0 1 0 0 240 120 120 0 0 0 0-240zm0 200a80 80 0 1 1 0-160 80 80 0 0 1 0 160z" opacity="0.3"/>
  </svg>
);

export default function RoyalIntro({ data }) {
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Elegant stagger reveal for the arched frames and text
    gsap.from(".reveal-item", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      stagger: 0.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      }
    });

    // Subtle continuous rotation for the mandalas to make the background feel alive
    gsap.to(".mandala-spin-slow", {
      rotate: 360,
      duration: 60,
      repeat: -1,
      ease: "linear",
    });

    gsap.to(".mandala-spin-reverse", {
      rotate: -360,
      duration: 80,
      repeat: -1,
      ease: "linear",
    });

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden bg-gradient-to-br from-[#FDF9F1] via-[#F8EFE1] to-[#F3E3CF]">
      
      {/* 1. Royal Mandala Corner Decorations (like your reference image) */}
      <MandalaPattern className="w-96 h-96 -top-32 -left-32 mandala-spin-slow" />
      <MandalaPattern className="w-[30rem] h-[30rem] -bottom-48 -right-48 mandala-spin-reverse opacity-15" />
      
      {/* Small floating accents */}
      <MandalaPattern className="w-48 h-48 top-1/4 -right-24 mandala-spin-slow opacity-5" />
      <MandalaPattern className="w-64 h-64 bottom-1/4 -left-32 mandala-spin-reverse opacity-5" />

      {/* 2. Optional: A subtle noise overlay to give it a textured paper feel */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20 reveal-item">
          <p className="text-[#B88A44] tracking-[0.2em] text-xs uppercase mb-4 font-sans font-semibold">
            With Divine Blessings
          </p>
          <h2 className="text-4xl md:text-6xl font-serif text-[#7B1113] mb-6 drop-shadow-sm">
            Two Hearts, One Journey
          </h2>
          <div className="flex justify-center items-center gap-4">
            {/* Elegant divider */}
            <div className="flex items-center gap-2">
              <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
              <span className="text-[#D4AF37] text-xl">✤</span>
              <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
            </div>
          </div>
        </div>

        {/* Profiles Section */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 relative">
          
          {/* Subtle connecting line behind the profiles (desktop only) */}
          <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent -z-10"></div>

          {/* Groom Profile */}
          <div className="reveal-item flex flex-col items-center group relative">
            <div className="p-3 bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-t-[160px] rounded-b-2xl mb-8 transition-all duration-500 group-hover:from-[#D4AF37]/40 shadow-lg">
              <div className="w-64 h-80 md:w-[19rem] md:h-[26rem] overflow-hidden rounded-t-[150px] rounded-b-xl relative border-[3px] border-[#FCF9F2]">
                <div className="absolute inset-0 bg-[#7B1113]/10 mix-blend-overlay z-10 transition-opacity duration-300 group-hover:opacity-0"></div>
                <img 
                  src={data.groom.image} 
                  alt="Groom" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-[#4A1A1A] mb-2">{data.groom.name}</h3>
            <p className="text-xs tracking-widest text-[#B88A44] font-sans uppercase mb-1">The Groom</p>
            <p className="text-sm text-gray-500 font-serif italic text-center max-w-[250px]">
              S/o {data.groom.parents}
            </p>
          </div>

          {/* Elegant Ampersand */}
          <div className="reveal-item text-6xl md:text-8xl font-serif text-[#D4AF37] opacity-90 drop-shadow-md pb-16">
            &
          </div>

          {/* Bride Profile */}
          <div className="reveal-item flex flex-col items-center group relative">
             <div className="p-3 bg-gradient-to-bl from-[#D4AF37]/20 to-transparent rounded-t-[160px] rounded-b-2xl mb-8 transition-all duration-500 group-hover:from-[#D4AF37]/40 shadow-lg">
              <div className="w-64 h-80 md:w-[19rem] md:h-[26rem] overflow-hidden rounded-t-[150px] rounded-b-xl relative border-[3px] border-[#FCF9F2]">
                <div className="absolute inset-0 bg-[#7B1113]/10 mix-blend-overlay z-10 transition-opacity duration-300 group-hover:opacity-0"></div>
                <img 
                  src={data.bride.image} 
                  alt="Bride" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-[#4A1A1A] mb-2">{data.bride.name}</h3>
            <p className="text-xs tracking-widest text-[#B88A44] font-sans uppercase mb-1">The Bride</p>
            <p className="text-sm text-gray-500 font-serif italic text-center max-w-[250px]">
              D/o {data.bride.parents}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}