import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Reusable Mandala SVG for the background
const MandalaPattern = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 512 512" fill="currentColor" className={`absolute pointer-events-none opacity-[0.05] text-[#D4AF37] ${className}`}>
    <path d="M256 0c15 35 30 55 60 70-30 15-45 35-60 70-15-35-30-55-60-70 30-15 45-35 60-70zm120 40c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm-240 0c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm120 120c45 0 90 15 130 40-20 30-20 70 0 100-40 25-85 40-130 40s-90-15-130-40c20-30 20-70 0-100 40-25 85-40 130-40zm0 40c-35 0-65 20-80 50 15 30 45 50 80 50s65-20 80-50c-15-30-45-50-80-50z" />
    <path d="M256 96a160 160 0 1 0 0 320 160 160 0 0 0 0-320zm0 280a120 120 0 1 1 0-240 120 120 0 0 1 0 240z" opacity="0.5"/>
    <path d="M256 136a120 120 0 1 0 0 240 120 120 0 0 0 0-240z" opacity="0.3"/>
  </svg>
);

const FloralDivider = () => (
  <svg width="100" height="20" viewBox="0 0 120 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="mx-auto my-6 opacity-70 text-[#D4AF37]">
    <path d="M60 12C55 12 50 8 50 4C50 16 40 12 35 12C45 12 50 16 50 20C50 10 55 12 60 12ZM60 12C65 12 70 8 70 4C70 16 80 12 85 12C75 12 70 16 70 20C70 10 65 12 60 12Z" fill="currentColor"/>
    <circle cx="60" cy="12" r="3" fill="currentColor"/>
    <path d="M10 12L30 12" stroke="currentColor" strokeWidth="1"/>
    <path d="M90 12L110 12" stroke="currentColor" strokeWidth="1"/>
  </svg>
);

interface StoryAndMediaProps {
  targetDate: string;
  videoUrl?: string;
  storyText?: string;
  familyMessage?: string;
}

export default function StoryAndMedia({ targetDate, videoUrl, storyText, familyMessage }: StoryAndMediaProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(targetDate) - +new Date();
      if (difference > 0) {
        return {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        };
      }
      return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => setTimeLeft(calculateTimeLeft()), 1000);
    return () => clearInterval(timer);
  }, [targetDate]);

  useGSAP(() => {
    gsap.from(".story-reveal", {
      y: 50,
      opacity: 0,
      duration: 1.2,
      stagger: 0.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      }
    });

    gsap.to(".mandala-rotate", {
      rotate: 360,
      duration: 100,
      repeat: -1,
      ease: "linear",
    });
  }, { scope: sectionRef });

  return (
    // PREMIUM LUXURY PALETTE: Deep Bronze / Espresso gradient instead of Red
    <section ref={sectionRef} className="py-24 md:py-32 bg-gradient-to-br from-[#221C18] via-[#2F2721] to-[#1A1512] relative overflow-hidden border-y-[1px] border-[#D4AF37]/30">
      
      {/* Background Mandalas - Slower rotation, lower opacity for elegance */}
      <MandalaPattern className="w-[45rem] h-[45rem] -top-48 -left-48 mandala-rotate" />
      <MandalaPattern className="w-[40rem] h-[40rem] -bottom-32 -right-32 mandala-rotate" />

      <div className="max-w-6xl mx-auto px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-center">
          
          {/* Left Column: Story & Family Message */}
          <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
            
            <div className="story-reveal mb-8">
              <p className="text-[#D4AF37] tracking-[0.3em] text-xs uppercase mb-4 font-sans font-medium">
                Our Journey
              </p>
              <h2 className="text-4xl md:text-5xl font-serif text-[#FCF9F2] leading-tight drop-shadow-sm">
                A Match Made in Heaven
              </h2>
              
              <div className="lg:hidden"><FloralDivider /></div>
              <div className="hidden lg:block w-20 h-[1px] bg-gradient-to-r from-[#D4AF37] to-transparent my-6"></div>
              
              <p className="text-[#FCF9F2]/70 font-serif italic text-lg leading-relaxed mb-6 font-light">
                "{storyText || "From our first meeting to this beautiful moment, every step of our journey has been guided by love, laughter, and the blessings of our families. We cannot wait to begin this new chapter."}"
              </p>
            </div>

            {/* Parents / Family Message Block - Elegant minimalist box */}
            <div className="story-reveal p-6 md:p-8 border-[1px] border-[#D4AF37]/30 bg-gradient-to-br from-[#FCF9F2]/5 to-transparent backdrop-blur-sm rounded-sm relative mt-4">
              {/* Corner Accents - Minimalist */}
              <div className="absolute top-0 left-0 w-4 h-4 border-t border-l border-[#D4AF37]/70"></div>
              <div className="absolute top-0 right-0 w-4 h-4 border-t border-r border-[#D4AF37]/70"></div>
              <div className="absolute bottom-0 left-0 w-4 h-4 border-b border-l border-[#D4AF37]/70"></div>
              <div className="absolute bottom-0 right-0 w-4 h-4 border-b border-r border-[#D4AF37]/70"></div>
              
              <div className="absolute -top-5 left-1/2 lg:left-8 -translate-x-1/2 lg:translate-x-0 px-3 bg-[#2F2721] text-[#D4AF37] text-3xl font-serif leading-none">
                ❝
              </div>
              <p className="text-sm text-[#FCF9F2]/80 font-sans tracking-wide leading-loose text-center lg:text-left pt-3 font-light">
                {familyMessage || "With the divine grace of the Almighty and the joyful hearts of our elders, we cordially invite you to share our happiness and bless the couple."}
              </p>
            </div>

          </div>

          {/* Right Column: Video & Royal Countdown */}
          <div className="lg:col-span-7 flex flex-col items-center">
            
            {/* The Video/Slideshow Player - Elegant Champagne Gold Frame */}
            <div className="story-reveal w-full p-[2px] bg-gradient-to-br from-[#D4AF37]/50 via-[#D4AF37]/10 to-[#D4AF37]/40 rounded-xl mb-14 shadow-2xl relative">
              <div className="relative aspect-video rounded-[10px] overflow-hidden bg-[#1A1512]">
                {videoUrl ? (
                  <iframe 
                    src={videoUrl} 
                    className="w-full h-full object-cover"
                    allow="autoplay; fullscreen"
                  ></iframe>
                ) : (
                  <div className="w-full h-full relative flex items-center justify-center">
                    <img src="https://picsum.photos/800/450?random=15" alt="Pre-wedding" className="w-full h-full object-cover opacity-60" />
                    {/* Glassmorphism Play Button */}
                    <div className="absolute z-20 w-16 h-16 bg-[#FCF9F2]/10 backdrop-blur-md border border-[#D4AF37]/50 rounded-full flex items-center justify-center cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.3)] transition-all hover:scale-110 hover:bg-[#D4AF37]/20">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 text-[#FCF9F2] ml-1">
                        <path d="M5 3l14 9-14 9V3z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* The Integrated Countdown - Jharokha (Arch) Style */}
            <div className="story-reveal w-full">
              <p className="text-center text-[#D4AF37] font-serif italic text-xl mb-8">
                The Auspicious Moment Approaches...
              </p>
              
              <div className="flex justify-center gap-3 md:gap-6">
                {Object.entries(timeLeft).map(([unit, value]) => (
                  <div key={unit} className="flex flex-col items-center">
                    {/* Arched Cream Cards with Deep Bronze Text */}
                    <div className="w-[4.5rem] h-24 md:w-20 md:h-28 bg-gradient-to-b from-[#FCF9F2] to-[#EAE0D5] border border-[#D4AF37]/60 rounded-t-full rounded-b-md flex flex-col items-center justify-center shadow-[0_10px_20px_rgba(0,0,0,0.3)] relative overflow-hidden group hover:-translate-y-1 transition-transform">
                      {/* Inner gold rim */}
                      <div className="absolute inset-[3px] border border-[#D4AF37]/20 rounded-t-full rounded-b-sm pointer-events-none"></div>
                      
                      <span className="text-3xl md:text-4xl font-serif text-[#2F2721] relative z-10 mt-2">
                        {value.toString().padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-[9px] md:text-[11px] uppercase tracking-[0.2em] text-[#D4AF37] font-medium mt-4">
                      {unit}
                    </span>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}