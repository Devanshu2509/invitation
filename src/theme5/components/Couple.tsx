import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';
import { ArchPortrait, RoyalDivider } from './RoyalOrnaments';
import { getCouple } from '../royalUtils';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Couple({ config = {} }: any) {
  const sectionRef = useRef(null);
  const { bride, groom } = getCouple(config);

  useBuilderSafeGSAP(
    // No entrance animations needed
    undefined,
    // Scroll-triggered reveal — only in live mode
    () => {
      gsap.from(".reveal-item", {
        y: 40,
        opacity: 0,
        duration: 1.2,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    },
    { scope: sectionRef }
  );

  const people = [
    { ...groom, label: 'The Groom', tilt: 2 },
    { ...bride, label: 'The Bride', tilt: -2 },
  ];

  return (
    <section ref={sectionRef} className="royal-paper py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 text-center">
        <div className="reveal-item">
          <p className="text-[var(--theme-secondary)] tracking-[0.35em] text-[10px] sm:text-xs uppercase font-brand-body">The happy couple</p>
          <h2 className="mt-3 font-brand-heading italic text-[var(--theme-primary)] text-[clamp(2rem,8vw,3.5rem)] leading-tight">
            Meet the Bride &amp; Groom
          </h2>
          <RoyalDivider className="mt-5" />
        </div>

        {/* Side by side even on phones, with the ampersand between them */}
        <div className="mt-14 grid grid-cols-[1fr_auto_1fr] items-start gap-3 sm:gap-8 md:gap-14">
          {people.map((person, i) => (
            <div key={person.label} className={`reveal-item flex flex-col items-center ${i === 1 ? 'col-start-3' : ''}`}>
              <div className="w-full max-w-[15rem] px-2 sm:px-3 pt-2 sm:pt-3">
                <ArchPortrait image={person.image} name={person.firstName} tilt={person.tilt} />
              </div>
              <h3 className="mt-7 font-brand-heading text-[var(--theme-primary)] text-xl sm:text-3xl leading-tight">{person.fullName}</h3>
              <p className="mt-1.5 text-[9px] sm:text-[10px] tracking-[0.3em] uppercase text-[var(--theme-secondary)] font-brand-body">{person.label}</p>
              {person.family && (
                <p className="mt-2 text-xs sm:text-sm text-[var(--theme-text-secondary)] font-brand-heading italic leading-relaxed max-w-[16rem]">{person.family}</p>
              )}
            </div>
          ))}
          <div className="reveal-item col-start-2 row-start-1 self-center pt-0 -mt-16 sm:mt-0" aria-hidden="true">
            <span className="font-brand-accent text-[var(--theme-secondary)] text-5xl sm:text-7xl">&amp;</span>
          </div>
        </div>
      </div>
    </section>
  );
}
