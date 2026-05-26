import React, { useState, useRef } from 'react';
import gsap from 'gsap';

export default function Envelope({ props, onOpen, mode }: any) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef(null);
  const title = props?.title || "Exclusive Invitation";
  const subtitle = props?.subtitle || "Tap to Reveal the Evening";
  
  const isBuilder = mode === 'builder';

  const handleOpen = () => {
    if (isOpen || isBuilder) return;
    
    const tl = gsap.timeline({
      onComplete: () => onOpen?.()
    });

    tl.to(".envelope-flap", {
      rotateX: -180,
      duration: 1.2,
      ease: "power2.inOut"
    })
    .to(".invite-card", {
      y: -100,
      opacity: 0,
      duration: 1,
      ease: "power2.in"
    }, "-=0.4")
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.8,
      ease: "power1.inOut"
    });

    setIsOpen(true);
  };

  return (
    <div ref={containerRef} className={`${isBuilder ? 'relative h-[80vh] my-12 rounded-[40px] border-4 border-dashed border-slate-200' : 'fixed inset-0'} z-[200] bg-slate-900 flex items-center justify-center p-6`}>
      <div className={`relative w-full max-w-[500px] h-[350px] perspective-1000 ${isBuilder ? '' : 'cursor-pointer'}`} onClick={handleOpen}>
        
        {/* Envelope Back */}
        <div className="absolute inset-0 bg-[#1e293b] rounded-lg shadow-2xl border border-slate-800"></div>
        
        {/* The Card (Inside) */}
        <div className="invite-card absolute inset-4 bg-white rounded shadow-inner flex flex-col items-center justify-center text-center p-8">
          <div className="w-12 h-[1px] bg-slate-200 mb-6"></div>
          <h2 className="text-2xl font-serif text-slate-800 mb-2 italic tracking-tight">{title}</h2>
          <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{subtitle}</p>
          <div className="w-12 h-[1px] bg-slate-200 mt-6"></div>
        </div>

        {/* Envelope Sides */}
        <div className="absolute inset-0 bg-[#1e293b] rounded-lg border border-slate-800 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-tr from-black/20 to-transparent"></div>
        </div>

        {/* Envelope Flap */}
        <div className="envelope-flap absolute top-0 left-0 w-full h-1/2 bg-[#2c3e50] rounded-t-lg origin-top border-b border-slate-700 shadow-xl z-20 flex items-center justify-center overflow-hidden">
          <div className="w-12 h-12 rounded-full border border-slate-500/30 flex items-center justify-center">
             <div className="w-8 h-8 rounded-full border border-slate-500/50 flex items-center justify-center text-white/40 font-serif italic text-xs">M</div>
          </div>
        </div>

        {/* Interaction Hint */}
        {!isBuilder && (
          <div className="absolute -bottom-16 left-0 w-full text-center">
            <p className="text-white/30 text-[10px] font-black uppercase tracking-[0.5em] animate-pulse">Touch to Open</p>
          </div>
        )}
      </div>
      
      <style>{`
        .perspective-1000 {
          perspective: 1000px;
        }
      `}</style>
    </div>
  );
}
