import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Sleek Minimalist Divider for Theme 2
const ModernDivider = () => (
  <div className="flex items-center justify-center gap-4 my-8 opacity-60">
    <div className="h-[1px] w-12 md:w-20 bg-gradient-to-r from-transparent to-[#94A3B8]"></div>
    <div className="w-1.5 h-1.5 rotate-45 bg-[#E2E8F0] shadow-[0_0_6px_rgba(226,232,240,0.6)]"></div>
    <div className="h-[1px] w-12 md:w-20 bg-gradient-to-l from-transparent to-[#94A3B8]"></div>
  </div>
);

export default function StoryAndMedia({ config, props }: any) {
  const sectionRef = useRef<HTMLElement>(null);
  const targetDate = props?.targetDate || config?.global?.date || new Date().toISOString();
  const videoUrlRaw = props?.videoUrl;
  const storyText = props?.storyText;
  const familyMessage = props?.familyMessage;
  
  // Helper to format YouTube URLs into embed format
  const getEmbedUrl = (url: string) => {
    if (!url) return null;
    if (url.includes('youtube.com/embed/')) return url;
    
    let videoId = '';
    if (url.includes('youtu.be/')) {
      videoId = url.split('youtu.be/')[1].split('?')[0];
    } else if (url.includes('youtube.com/watch')) {
      const searchParams = new URLSearchParams(new URL(url).search);
      videoId = searchParams.get('v') || '';
    }
    
    return videoId ? `https://www.youtube.com/embed/${videoId}?autoplay=0&mute=0&rel=0` : url;
  };

  const videoUrl = getEmbedUrl(videoUrlRaw);
  
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Countdown Logic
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

  useBuilderSafeGSAP(
    undefined,
    // Scroll-triggered — only in live mode
    () => {
      gsap.from(".story-reveal", {
        y: 40,
        opacity: 0,
        duration: 1.5,
        stagger: 0.15,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        }
      });

      gsap.to(".bg-lines", {
        yPercent: -20,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[#020617] relative overflow-hidden border-y-[1px] border-[#1E293B]">
      
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-lines"
           style={{ 
             backgroundImage: 'linear-gradient(30deg, #E2E8F0 1px, transparent 1px)',
             backgroundSize: '100px 100px'
           }}>
      </div>
      
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-[#0F172A] blur-[120px] rounded-full pointer-events-none z-0"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          <div className="lg:col-span-5 flex flex-col justify-center text-center lg:text-left">
            
            <div className="story-reveal mb-10">
              <p className="text-[#94A3B8] tracking-[0.4em] text-[10px] uppercase mb-5 font-sans font-light">
                Our Journey Continues
              </p>
              <h2 className="text-3xl md:text-5xl font-serif text-[#F8FAFC] leading-tight font-light">
                A Night To Remember
              </h2>
              
              <div className="lg:hidden"><ModernDivider /></div>
              <div className="hidden lg:block w-16 h-[1px] bg-gradient-to-r from-[#94A3B8] to-transparent my-8 opacity-60"></div>
              
              <p className="text-[#CBD5E1] font-serif italic text-lg leading-relaxed font-light">
                "{storyText || "As we step into this new chapter of our lives, we invite you to join us for an evening of celebration, dining, and dancing under the stars."}"
              </p>
            </div>

            <div className="story-reveal p-6 md:p-8 border-[1px] border-[#1E293B] bg-[#0F172A]/50 backdrop-blur-md rounded-sm relative mt-4 group hover:border-[#334155] transition-colors duration-500">
              
              <div className="absolute -top-4 left-1/2 lg:left-8 -translate-x-1/2 lg:translate-x-0 px-4 bg-[#020617] text-[#94A3B8] text-2xl font-serif font-light">
                ❝
              </div>
              <p className="text-sm text-[#94A3B8] font-sans tracking-widest leading-loose text-center lg:text-left pt-2 font-light uppercase">
                {familyMessage || "We look forward to celebrating this joyous occasion with our closest friends and family."}
              </p>
            </div>

          </div>

          <div className="lg:col-span-7 flex flex-col items-center">
            
            <div className="story-reveal w-full p-[1px] bg-gradient-to-br from-[#475569] via-[#0F172A] to-[#1E293B] rounded-sm mb-16 shadow-[0_0_40px_rgba(0,0,0,0.8)] relative">
              <div className="relative aspect-video rounded-sm overflow-hidden bg-[#020617]">
                {videoUrl ? (
                  <iframe 
                    src={videoUrl} 
                    className="w-full h-full object-cover grayscale-[10%]"
                    allow="autoplay; fullscreen"
                  ></iframe>
                ) : (
                  <div className="w-full h-full relative flex items-center justify-center group/video">
                    <img src="https://picsum.photos/800/450?random=20" alt="Cinematic Moments" className="w-full h-full object-cover opacity-50 grayscale-[30%] transition-transform duration-1000 group-hover/video:scale-105" />
                    <div className="absolute z-20 w-16 h-16 bg-[#0F172A]/60 backdrop-blur-md border-[1px] border-[#94A3B8]/50 rounded-full flex items-center justify-center cursor-pointer transition-all duration-300 hover:scale-110 hover:bg-[#1E293B]/80 hover:border-[#E2E8F0]">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 text-[#F8FAFC] ml-1">
                        <path d="M5 3l14 9-14 9V3z" />
                      </svg>
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="story-reveal w-full">
              <p className="text-center text-[#94A3B8] font-sans tracking-[0.3em] text-xs uppercase mb-8 font-light">
                Countdown to the Celebration
              </p>
              
              <div className="flex justify-center gap-3 md:gap-8">
                {Object.entries(timeLeft).map(([unit, value]) => (
                  <div key={unit} className="flex flex-col items-center">
                    <div className="w-16 h-20 md:w-20 md:h-24 bg-gradient-to-b from-[#0F172A] to-[#020617] border-[1px] border-[#1E293B] rounded-sm flex flex-col items-center justify-center shadow-lg relative overflow-hidden group hover:border-[#334155] transition-colors duration-300">
                      
                      <span className="text-3xl md:text-4xl font-light text-[#F8FAFC] relative z-10 drop-shadow-[0_0_10px_rgba(226,232,240,0.3)]">
                        {value.toString().padStart(2, '0')}
                      </span>
                    </div>
                    <span className="text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#64748B] font-light mt-4">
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