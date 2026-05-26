import { useRef, useState } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export default function Envelope({ config = {}, props = {}, onOpen, ...other }: any) {
  const containerRef = useRef(null);
  const topFlapRef = useRef(null);
  const bottomFlapRef = useRef(null);
  const sealRef = useRef(null);
  const [isOpening, setIsOpening] = useState(false);

  // Backward compatibility
  const legacyData = (other as any).data || {};
  const subtitle = props.subtitle || "The Wedding Reception Of";

  const { contextSafe } = useGSAP({ scope: containerRef });

  const handleOpen = contextSafe(() => {
    if (isOpening || isBuilder) return;
    setIsOpening(true);

    const tl = gsap.timeline({
      defaults: { force3D: true },
      onComplete: () => {
        setTimeout(() => {
          onOpen?.();
          import('gsap/ScrollTrigger').then(({ ScrollTrigger }) => {
            ScrollTrigger.refresh();
          });
        }, 250);
      }
    });

    tl.to(sealRef.current, {
      scale: 1.1,
      duration: 0.15,
      ease: 'power1.out'
    })
    .to(sealRef.current, {
      scale: 0,
      opacity: 0,
      duration: 0.4,
      ease: 'power2.in'
    })
    .to(topFlapRef.current, {
      yPercent: -120,
      duration: 1.2,
      ease: 'power3.inOut'
    }, '-=0.1')
    .to(bottomFlapRef.current, {
      yPercent: 120,
      duration: 1.2,
      ease: 'power3.inOut'
    }, '<')
    .to(containerRef.current, {
      opacity: 0,
      duration: 0.4,
      ease: 'power2.out'
    }, '-=0.4');
  });

  const isBuilder = other.mode === 'builder';

  return (
    <div ref={containerRef} className={`${isBuilder ? 'relative h-[80vh]' : 'fixed inset-0'} z-[200] flex flex-col items-center justify-center bg-[#F8FAFC] overflow-hidden ${isOpening ? 'pointer-events-none' : ''}`}>
      
      {/* Top Flap - Sleek V-Shape */}
      <div 
        ref={topFlapRef}
        className="absolute top-0 left-0 w-full h-[55%] bg-gradient-to-b from-[#0B1120] to-[#141E30] shadow-[0_10px_30px_rgba(0,0,0,0.5)] flex flex-col items-center justify-end pb-16 md:pb-24 z-20"
        style={{ clipPath: 'polygon(0 0, 100% 0, 100% 70%, 50% 100%, 0 70%)' }}
      >
        <div className="flex flex-col items-center text-center px-4">
          <p className="text-[#94A3B8] tracking-[0.4em] text-xs uppercase font-light mb-2">
            {subtitle}
          </p>
          <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-[#E2E8F0] to-transparent mb-4"></div>
        </div>
      </div>

      {/* Silver Geometric Seal */}
      <button
        ref={sealRef}
        onClick={handleOpen}
        className="absolute top-[55%] -translate-y-1/2 left-1/2 -translate-x-1/2 z-30 w-20 h-20 md:w-24 md:h-24 flex items-center justify-center cursor-pointer hover:scale-105 transition-transform duration-300 group drop-shadow-[0_0_15px_rgba(226,232,240,0.3)]"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-[#F1F5F9] via-[#94A3B8] to-[#475569] rotate-45 rounded-sm border border-[#FFFFFF]/50 shadow-inner group-hover:shadow-[0_0_25px_rgba(226,232,240,0.6)] transition-shadow duration-300"></div>
        <div className="absolute inset-2 bg-[#0B1120] rotate-45 flex items-center justify-center border border-[#94A3B8]/30"></div>
        
        <span className="relative z-10 text-[#E2E8F0] text-[10px] md:text-xs tracking-widest uppercase font-light text-center leading-tight">
          Tap<br/>Open
        </span>
      </button>

      {/* Bottom Flap */}
      <div 
        ref={bottomFlapRef}
        className="absolute bottom-0 left-0 w-full h-[55%] bg-[#0F172A] z-10 flex items-end justify-center pb-8"
      >
        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(45deg,transparent_25%,#E2E8F0_25%,#E2E8F0_50%,transparent_50%,transparent_75%,#E2E8F0_75%,#E2E8F0_100%)] bg-[length:20px_20px]"></div>
        
        <p className="text-[#64748B] text-[10px] uppercase tracking-[0.3em] font-light">
          {props.footer || "Black Tie Optional"}
        </p>
      </div>

    </div>
  );
}