import React, { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

export default function Gallery({ props }: any) {
  const containerRef = useRef(null);
  const images = props?.images || [
    "https://images.unsplash.com/photo-1530103862676-fa392231633a?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1464347744102-11db6282f854?auto=format&fit=crop&w=800&q=80",
    "https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=800&q=80"
  ];

  useBuilderSafeGSAP(
    () => {
      gsap.from(".gallery-img", {
        scale: 0.9,
        opacity: 0,
        stagger: 0.15,
        duration: 1.2,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".gallery-grid",
          start: "top 80%",
        }
      });
    },
    undefined,
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 bg-[var(--theme-background)] px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="gallery-grid grid grid-cols-1 md:grid-cols-3 gap-8">
          {images.map((img: string, idx: number) => (
            <div 
              key={idx} 
              className={`gallery-img overflow-hidden rounded-[32px] shadow-2xl shadow-pink-100/20 aspect-[4/5] ${
                idx === 1 ? 'md:translate-y-12' : ''
              }`}
            >
              <img 
                src={img} 
                alt={`Memory ${idx + 1}`} 
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-1000"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
