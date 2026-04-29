import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger);

export default function Events({ data }) {
  const containerRef = useRef(null);

  useGSAP(() => {
    gsap.from(".event-card", {
      opacity: 0,
      y: 50,
      duration: 1,
      stagger: 0.2, // Slightly faster stagger feels more fluid
      ease: "power3.out",
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top 80%", // Triggers when the top of the container hits 80% down the viewport
        // toggleActions: "play none none reverse" // Optional: makes it re-animate when scrolling back up
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="py-24 bg-[#FCF9F2]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-cormorant text-[#7B1113] mb-4">Event Itinerary</h2>
          <div className="w-24 h-1 bg-[#D4AF37] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {data.map((event) => (
            <div 
              key={event.id} 
              className="event-card bg-white p-8 rounded-xl shadow-lg border border-[#D4AF37]/20 flex flex-col items-center text-center transition-transform duration-300 hover:-translate-y-2 hover:shadow-xl"
            >
              <div className="text-[#D4AF37] text-4xl mb-4">✧</div>
              <h3 className="text-2xl font-cormorant text-[#7B1113] mb-2">{event.title}</h3>
              <p className="text-gray-600 font-medium mb-1">{event.date}</p>
              <p className="text-[#D4AF37] font-semibold mb-4">{event.time}</p>
              <p className="text-gray-500 mb-6 italic">{event.venueName}</p>
              
              <div className="mt-auto w-full">
                <img 
                  src={event.mapImage} 
                  alt={`${event.title} Venue Map`} 
                  className="w-full h-32 object-cover rounded-lg mb-4 opacity-80 border border-gray-100"
                />
                <a 
                  href={event.googleMapsUrl} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-block px-6 py-2 border border-[#7B1113] text-[#7B1113] text-sm tracking-wide rounded-full hover:bg-[#7B1113] hover:text-white transition-colors duration-300"
                >
                  View on Map
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}