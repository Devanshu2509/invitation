import React, { useRef } from 'react';
import gsap from 'gsap';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';
import { MapPin, Clock } from 'lucide-react';

export default function Events({ props }: any) {
  const containerRef = useRef(null);
  const heading = props?.heading || "The Evening Itinerary";
  const items = props?.items || [];

  useBuilderSafeGSAP(
    () => {
      gsap.from(".event-row", {
        opacity: 0,
        x: -20,
        stagger: 0.2,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".events-container",
          start: "top 80%",
        }
      });
    },
    undefined,
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-32 bg-[var(--theme-surface)] border-y border-[var(--theme-secondary)]/10">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-4xl md:text-6xl font-serif text-[var(--theme-primary)] italic font-light">{heading}</h2>
          <div className="w-16 h-[1px] bg-[var(--theme-secondary)]/40 mx-auto mt-8"></div>
        </div>

        <div className="events-container space-y-16">
          {items.map((item: any, idx: number) => (
            <div key={item.id || idx} className="event-row flex flex-col md:flex-row md:items-center justify-between gap-8 group">
              <div className="flex-1">
                <span className="text-[10px] font-black uppercase tracking-[0.4em] text-[var(--theme-secondary)] opacity-60 mb-3 block">
                  {item.time}
                </span>
                <h3 className="text-2xl md:text-3xl font-serif text-[var(--theme-primary)] group-hover:text-[var(--theme-secondary)] transition-colors duration-500">
                  {item.title}
                </h3>
              </div>
              
              <div className="flex-1 md:text-right">
                <div className="flex md:justify-end items-center gap-3 text-[var(--theme-textSecondary)] mb-2">
                  <MapPin className="w-4 h-4 opacity-30" />
                  <span className="text-sm font-light tracking-wide">{item.venueName}</span>
                </div>
                {item.googleMapsUrl && (
                  <a 
                    href={item.googleMapsUrl}
                    target="_blank"
                    className="text-[10px] font-black uppercase tracking-widest text-[var(--theme-secondary)] hover:opacity-60 transition-opacity"
                  >
                    Direction
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
