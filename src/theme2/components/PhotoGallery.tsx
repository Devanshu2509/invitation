import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function PhotoGallery({ props = {}, ...other }: any) {
  const containerRef = useRef(null);
  const images = props?.images || other.images || [];
  const heading = props?.heading || other.heading || "Captured Moments";

  useBuilderSafeGSAP(
    undefined,
    // Scroll-triggered — only in live mode
    () => {
      gsap.from(".gallery-img", {
        scale: 0.9,
        opacity: 0,
        duration: 1,
        stagger: 0.1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 bg-[#020617] border-t-[1px] border-[#1E293B]">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-serif text-[#F8FAFC] mb-4 font-light">{heading}</h2>
          <div className="w-12 h-[1px] bg-[#475569] mx-auto"></div>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
          {images.map((src: string, index: number) => (
            <div key={index} className="gallery-img break-inside-avoid relative group overflow-hidden bg-[#0F172A] border-[1px] border-[#1E293B] rounded-sm">
              <img 
                src={src} 
                alt={`Gallery ${index}`} 
                className="w-full h-auto object-cover grayscale-[40%] opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 ease-in-out group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}