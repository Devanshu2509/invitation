import React, { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

export default function Story({ props }: any) {
  const containerRef = useRef(null);
  const storyText = props?.storyText || "A year older, a year wiser, and a lifetime of memories to make. We can't wait to celebrate this special milestone with you.";
  const familyMessage = props?.familyMessage || "Your presence is the greatest gift we could ask for.";

  useBuilderSafeGSAP(
    () => {
      gsap.from(".story-card", {
        y: 50,
        opacity: 0,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".story-card",
          start: "top 80%",
        }
      });
    },
    undefined,
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 bg-[var(--theme-background)] px-6 relative overflow-hidden">
      {/* Decorative blobs for continuity */}
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-[var(--theme-primary)]/5 rounded-full blur-3xl -translate-x-1/2"></div>
      
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <div className="story-card bg-[var(--theme-surface)] p-12 md:p-20 rounded-[40px] shadow-2xl shadow-pink-200/20 border border-pink-100/50">
          <div className="w-16 h-[1px] bg-[var(--theme-primary)]/30 mx-auto mb-10"></div>
          
          <h2 className="text-3xl md:text-5xl font-serif text-[var(--theme-textPrimary)] mb-12 italic leading-tight">
            "{storyText}"
          </h2>
          
          <p className="text-lg md:text-xl text-[var(--theme-textSecondary)] font-light tracking-wide leading-relaxed">
            {familyMessage}
          </p>
          
          <div className="w-16 h-[1px] bg-[var(--theme-primary)]/30 mx-auto mt-10"></div>
        </div>
      </div>
    </section>
  );
}
