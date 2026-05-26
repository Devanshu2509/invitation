import React, { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

export default function Gallery({ props }: any) {
  const containerRef = useRef(null);
  const images = props?.images || [
    "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1519225495810-7517c5a02e7e?auto=format&fit=crop&w=800&q=80"
  ];

  useBuilderSafeGSAP(
    () => {
      gsap.from(".gallery-frame", {
        opacity: 0,
        y: 40,
        stagger: 0.3,
        duration: 1.5,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".gallery-container",
          start: "top 75%",
        }
      });
    },
    undefined,
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-32 bg-[var(--theme-background)]">
      <div className="gallery-container max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {images.map((img: string, idx: number) => (
            <div key={idx} className="gallery-frame group">
              <div className="relative p-3 bg-white shadow-2xl transition-transform duration-700 group-hover:-rotate-2 group-hover:scale-[1.02]">
                <div className="overflow-hidden aspect-[3/4]">
                  <img 
                    src={img} 
                    alt={`Moment ${idx + 1}`} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  />
                </div>
                {/* Minimalist Caption space */}
                <div className="pt-6 pb-2 text-center">
                  <span className="text-[10px] font-black uppercase tracking-[0.3em] text-[var(--theme-secondary)] opacity-40 italic">
                    — CHAPTER {idx + 1} —
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
