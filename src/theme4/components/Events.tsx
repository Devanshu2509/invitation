import React, { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';
import { MapPin, Clock, Calendar } from 'lucide-react';

export default function Events({ props }: any) {
  const containerRef = useRef(null);
  const heading = props?.heading || "The Party Details";
  const items = props?.items || [];

  useBuilderSafeGSAP(
    () => {
      gsap.from(".event-item", {
        opacity: 0,
        y: 30,
        stagger: 0.2,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".event-item",
          start: "top 85%",
        }
      });
    },
    undefined,
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 bg-[var(--theme-background)] px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[10px] font-black uppercase tracking-[0.5em] text-[var(--theme-primary)] opacity-60">Join Us</span>
          <h2 className="text-4xl md:text-6xl font-serif text-[var(--theme-textPrimary)] mt-4 italic">{heading}</h2>
        </div>

        <div className="flex flex-wrap justify-center gap-10">
          {items.map((item: any, idx: number) => (
            <div key={item.id || idx} className="event-item group w-full max-w-[400px] bg-[var(--theme-surface)] rounded-[40px] p-10 border border-pink-50 shadow-xl shadow-pink-100/10 hover:-translate-y-2 transition-all duration-500">
              <div className="w-14 h-14 bg-[var(--theme-secondary)]/20 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 group-hover:rotate-6 transition-all duration-500">
                <Calendar className="w-6 h-6 text-[var(--theme-primary)]" />
              </div>
              
              <h3 className="text-2xl font-serif text-[var(--theme-textPrimary)] mb-6 italic">{item.title}</h3>
              
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-[var(--theme-textSecondary)]">
                  <Clock className="w-4 h-4 opacity-50" />
                  <span className="text-sm font-medium tracking-wide uppercase">{item.time}</span>
                </div>
                <div className="flex items-center gap-4 text-[var(--theme-textSecondary)]">
                  <MapPin className="w-4 h-4 opacity-50" />
                  <span className="text-sm font-medium tracking-wide">{item.venueName}</span>
                </div>
              </div>

              {item.googleMapsUrl && (
                <a 
                  href={item.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-10 text-[10px] font-black uppercase tracking-widest text-[var(--theme-primary)] hover:opacity-60 transition-opacity border-b border-[var(--theme-primary)] pb-1"
                >
                  View on Map
                </a>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
