import { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

export default function Story({ props }: any) {
  const sectionRef = useRef<HTMLElement>(null);
  const storyText = props?.storyText || "As we embark on this new journey, we are filled with gratitude for the love and support that has brought us to this moment.";
  const familyMessage = props?.familyMessage || "We look forward to celebrating this special evening with our dearest family and friends.";

  useBuilderSafeGSAP(
    undefined,
    () => {
      gsap.from(".story-item", {
        opacity: 0,
        y: 40,
        duration: 1.2,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="py-24 md:py-32 bg-[var(--theme-surface)] relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="space-y-16 text-center">
          
          <div className="story-item">
            <span className="text-[var(--theme-secondary)] text-sm tracking-[0.3em] uppercase mb-6 block font-light">Our Story</span>
            <h2 className="text-3xl md:text-5xl font-serif text-[var(--theme-primary)] mb-8 font-light italic leading-relaxed">
              "{storyText}"
            </h2>
            <div className="w-12 h-[1px] bg-[var(--theme-secondary)]/40 mx-auto"></div>
          </div>

          <div className="story-item p-12 bg-[var(--theme-background)] border-[1px] border-[var(--theme-secondary)]/10 shadow-sm rounded-sm">
            <p className="text-[var(--theme-secondary)] font-serif text-lg md:text-xl leading-loose font-light italic uppercase tracking-wider">
              {familyMessage}
            </p>
          </div>

        </div>
      </div>
      
      {/* Decorative center element */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1px] h-24 bg-gradient-to-b from-[var(--theme-secondary)] to-transparent opacity-30"></div>
    </section>
  );
}
