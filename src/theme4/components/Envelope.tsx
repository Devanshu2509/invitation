import React, { useState, useRef } from 'react';
import gsap from 'gsap';
import CherryBlossoms from './CherryBlossoms';

export default function Envelope({ props, onOpen, mode }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const title = props?.title || "A Birthday Surprise";
  const subtitle = props?.subtitle || "Tap to Celebrate";
  
  const isBuilder = mode === 'builder';

  const handleOpen = () => {
    if (isOpen || isBuilder) return;
    
    const tl = gsap.timeline({
      onComplete: () => onOpen?.()
    });

    tl.to(".flap", {
      rotateX: -180,
      duration: 1.2,
      ease: "power2.inOut"
    })
    .to(".card", {
      y: -50,
      opacity: 0,
      duration: 0.8,
      ease: "power2.in"
    }, "-=0.4")
    .to(containerRef.current, {
      opacity: 0,
      duration: 1,
      ease: "power1.inOut"
    });

    setIsOpen(true);
  };

  return (
    <div ref={containerRef} className={`${isBuilder ? 'relative h-[80vh] my-12 rounded-[40px] border-4 border-dashed border-rose-200' : 'fixed inset-0'} z-[200] bg-rose-50 flex items-center justify-center p-6 overflow-hidden`}>
      <CherryBlossoms />
      
      <div className={`relative w-full max-w-[450px] h-[320px] ${isBuilder ? '' : 'cursor-pointer'}`} onClick={handleOpen} style={{ perspective: '1000px' }}>
        
        {/* Envelope Body */}
        <div className="absolute inset-0 bg-pink-100 rounded-2xl shadow-2xl border border-pink-200"></div>
        
        {/* The Card */}
        <div className="card absolute inset-4 bg-white rounded-xl shadow-inner flex flex-col items-center justify-center text-center p-6">
          <h2 className="text-3xl font-serif text-pink-500 mb-2 italic">{title}</h2>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-pink-300">{subtitle}</p>
        </div>

        {/* Envelope Sides (Visual depth) */}
        <div className="absolute inset-0 bg-pink-100/50 rounded-2xl overflow-hidden pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-tr from-pink-200/40 to-transparent"></div>
        </div>

        {/* Flap */}
        <div className="flap absolute top-0 left-0 w-full h-1/2 bg-pink-200 rounded-t-2xl origin-top border-b border-pink-300 shadow-lg z-20 flex items-center justify-center">
          <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md">
            <div className="w-6 h-6 text-pink-400">✨</div>
          </div>
        </div>

        {/* Floating Hint */}
        {!isBuilder && (
          <div className="absolute -bottom-16 left-0 w-full text-center">
            <p className="text-pink-400/60 text-[10px] font-black uppercase tracking-[0.4em] animate-pulse">Open the Magic</p>
          </div>
        )}
      </div>
    </div>
  );
}
