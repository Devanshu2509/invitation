import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

gsap.registerPlugin(ScrollTrigger);

export default function Events({ props }: any) {
  const containerRef = useRef(null);
  const items = props?.items || [];
  const heading = props?.heading || "Event Itinerary";

  useBuilderSafeGSAP(
    undefined,
    // Scroll-triggered reveal — only in live mode
    () => {
      gsap.from(".event-card", {
        opacity: 0,
        y: 50,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 bg-[#FCF9F2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-serif text-[var(--theme-primary)] mb-4">{heading}</h2>
          <div className="w-24 h-1 bg-[var(--theme-secondary)] mx-auto"></div>
        </div>

        <div className="flex flex-wrap justify-center gap-8">
          {items.map((event: any) => (
            <div 
              key={event.id} 
              className="event-card w-full md:w-[calc(33.33%-2rem)] min-w-[300px] bg-white p-8 rounded-xl shadow-lg border border-[var(--theme-secondary)]/20 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-[var(--theme-secondary)] text-4xl mb-4">✧</div>
              <h3 className="text-2xl font-serif text-[var(--theme-primary)] mb-2">{event.title}</h3>
              <p className="text-gray-600 font-medium mb-1">{event.date}</p>
              <p className="text-[var(--theme-secondary)] font-semibold mb-4">{event.time}</p>
              <p className="text-gray-500 mb-6 italic">{event.venueName}</p>
              
              <div className="mt-auto w-full">
                {event.mapImage && (
                  <img 
                    src={event.mapImage} 
                    alt={`${event.title} Venue Map`} 
                    className="w-full h-32 object-cover rounded-lg mb-4 opacity-80 border border-gray-100"
                  />
                )}
                {event.googleMapsUrl && (
                  <a 
                    href={event.googleMapsUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block px-6 py-2 border border-[var(--theme-primary)] text-[var(--theme-primary)] text-sm tracking-wide rounded-full hover:bg-[var(--theme-primary)] hover:text-white transition-colors duration-300"
                  >
                    View on Map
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