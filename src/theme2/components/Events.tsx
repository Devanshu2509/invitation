import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Events({ props = {}, ...other }: any) {
  const containerRef = useRef(null);
  const items = props?.items || other.data || [];
  const heading = props?.heading || other.heading || "Order of Events";
  const subheading = props?.subheading || other.subheading || "The Evening's Flow";

  useBuilderSafeGSAP(
    undefined,
    // Scroll-triggered — only in live mode
    () => {
      gsap.from(".event-node", {
        x: (index) => index % 2 === 0 ? -50 : 50,
        opacity: 0,
        duration: 1.2,
        stagger: 0.3,
        ease: "power2.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 85%",
        }
      });

      gsap.from(".timeline-line", {
        scaleY: 0,
        transformOrigin: "top center",
        duration: 2,
        ease: "power3.inOut",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 70%",
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="py-24 md:py-32 bg-[#020617] relative overflow-hidden">
      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-20">
          <p className="text-[#94A3B8] tracking-[0.4em] text-[10px] uppercase mb-4 font-sans font-light">
            {subheading}
          </p>
          <h2 className="text-3xl md:text-5xl font-serif text-[#F8FAFC] mb-6 font-light">
            {heading}
          </h2>
        </div>

        <div className="relative">
          <div className="timeline-line absolute left-[20px] md:left-1/2 top-0 bottom-0 w-[1px] bg-gradient-to-b from-transparent via-[#475569] to-transparent md:-translate-x-1/2"></div>

          <div className="space-y-12 md:space-y-24">
            {items.map((event: any, index: number) => (
              <div key={event.id} className={`event-node flex flex-col md:flex-row items-start md:items-center ${index % 2 === 0 ? 'md:flex-row-reverse' : ''} relative`}>
                
                <div className="absolute left-[16px] md:left-1/2 w-2 h-2 bg-[#E2E8F0] rounded-full shadow-[0_0_10px_rgba(226,232,240,0.8)] md:-translate-x-1/2 mt-6 md:mt-0 z-10"></div>

                <div className={`w-full md:w-1/2 pl-12 md:pl-0 ${index % 2 === 0 ? 'md:pl-16' : 'md:pr-16'}`}>
                  <div className="p-6 md:p-8 bg-[#0F172A]/80 backdrop-blur-md border-[1px] border-[#1E293B] hover:border-[#475569] transition-colors duration-500 rounded-sm group relative overflow-hidden">
                    
                    <div className="absolute inset-0 bg-gradient-to-br from-[#1E293B]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                    
                    <p className="text-[#E2E8F0] font-sans tracking-[0.2em] text-xs font-light mb-2">{event.time}</p>
                    <h3 className="text-2xl font-serif text-[#F8FAFC] mb-2 font-light">{event.title}</h3>
                    <p className="text-[#94A3B8] font-sans text-sm tracking-wide font-light uppercase mb-6">{event.venueName}</p>
                    
                    {event.mapImage && (
                      <div className="w-full h-32 overflow-hidden rounded-sm mb-4 border-[1px] border-[#1E293B]">
                        <img 
                          src={event.mapImage} 
                          alt="Venue" 
                          className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700 opacity-80"
                        />
                      </div>
                    )}
                    
                    {event.googleMapsUrl && (
                      <a 
                        href={event.googleMapsUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#E2E8F0] hover:text-white border-b-[1px] border-[#475569] hover:border-white pb-1 transition-all"
                      >
                        Location Details
                      </a>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}