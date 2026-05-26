import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Reusable Ampersand SVG for the middle
const RoyalAmpersand = () => (
  <svg width="60" height="60" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[var(--theme-secondary)] opacity-80">
    <path d="M50 20C40 20 35 28 35 35C35 45 45 50 55 55C65 60 70 70 70 80C70 90 60 95 50 95C40 95 30 90 30 80" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
    <circle cx="50" cy="50" r="45" stroke="currentColor" strokeWidth="0.5" strokeDasharray="4 4" />
  </svg>
);

export default function RoyalIntro({ config = {}, props = {} }: any) {
  const sectionRef = useRef(null);

  const bride = config?.principals?.find((p: any) => p.role === 'bride') || { firstName: 'Bride', lastName: '', bio: 'D/o Mr. & Mrs. Sharma', image: '' };
  const groom = config?.principals?.find((p: any) => p.role === 'groom') || { firstName: 'Groom', lastName: '', bio: 'S/o Mr. & Mrs. Verma', image: '' };

  // Normalize bride/groom names for the UI
  const brideName = bride.firstName ? `${bride.firstName} ${bride.lastName || ''}`.trim() : (bride.name || 'Bride');
  const groomName = groom.firstName ? `${groom.firstName} ${groom.lastName || ''}`.trim() : (groom.name || 'Groom');
  const brideParents = bride.bio || bride.parents || 'D/o Mr. & Mrs. Sharma';
  const groomParents = groom.bio || groom.parents || 'S/o Mr. & Mrs. Verma';
  const brideImage = bride.image || 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80';
  const groomImage = groom.image || 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80';

  useBuilderSafeGSAP(
    // No entrance animations needed
    undefined,
    // Scroll-triggered reveal — only in live mode
    () => {
      gsap.from(".reveal-item", {
        y: 60,
        opacity: 0,
        duration: 1.5,
        stagger: 0.3,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 85%",
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[var(--theme-background)] relative overflow-hidden">
      
      {/* Decorative Corners */}
      <div className="absolute top-0 left-0 w-32 h-32 border-t-2 border-l-2 border-[var(--theme-secondary)]/30 m-8 rounded-tl-3xl"></div>
      <div className="absolute bottom-0 right-0 w-32 h-32 border-b-2 border-r-2 border-[var(--theme-secondary)]/30 m-8 rounded-br-3xl"></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
        
        <div className="mb-20 reveal-item">
          <p className="text-[var(--theme-secondary)] tracking-[0.4em] text-xs md:text-sm uppercase mb-4 font-sans font-medium">The Happy Couple</p>
          <h2 className="text-4xl md:text-6xl font-serif text-[var(--theme-primary)] italic">Meet the Bride & Groom</h2>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-16">
          
          {/* Groom Block */}
          <div className="flex flex-col items-center reveal-item group">
            <div className="relative mb-8">
              <div className="absolute -inset-4 border-[1px] border-[var(--theme-secondary)]/40 rounded-t-[160px] rounded-b-2xl transform rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>
              <div className="w-64 h-80 md:w-[18rem] md:h-[24rem] overflow-hidden rounded-t-[150px] rounded-b-xl relative border-[3px] border-[#FCF9F2]">
                <img src={groomImage} alt="Groom" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-[var(--theme-primary)] mb-1">{groomName}</h3>
            <p className="text-[10px] tracking-widest text-[var(--theme-secondary)] font-sans uppercase mb-2">The Groom</p>
            <p className="text-xs text-gray-500 font-serif italic max-w-[250px]">{groomParents}</p>
          </div>

          {/* Central Divider */}
          <div className="reveal-item my-8 lg:my-0">
             <RoyalAmpersand />
          </div>

          {/* Bride Block */}
          <div className="flex flex-col items-center reveal-item group">
            <div className="relative mb-8">
              <div className="absolute -inset-4 border-[1px] border-[var(--theme-secondary)]/40 rounded-t-[160px] rounded-b-2xl transform -rotate-2 group-hover:rotate-0 transition-transform duration-700"></div>
              <div className="w-64 h-80 md:w-[18rem] md:h-[24rem] overflow-hidden rounded-t-[150px] rounded-b-xl relative border-[3px] border-[#FCF9F2]">
                <img src={brideImage} alt="Bride" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-[var(--theme-primary)] mb-1">{brideName}</h3>
            <p className="text-[10px] tracking-widest text-[var(--theme-secondary)] font-sans uppercase mb-2">The Bride</p>
            <p className="text-xs text-gray-500 font-serif italic max-w-[250px]">{brideParents}</p>
          </div>

        </div>
      </div>
    </section>
  );
}