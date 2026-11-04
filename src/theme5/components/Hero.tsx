import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';
import { Mandala } from '../../components/ui/Ornaments';
import { RoyalDivider } from './RoyalOrnaments';
import { getCouple, getEventDate } from '../royalUtils';
import { getSkin, scriptProps } from '../skins';

gsap.registerPlugin(ScrollTrigger, useGSAP);

export default function Hero({ config = {}, props = {} }: any) {
  const containerRef = useRef(null);
  const textRef = useRef(null);

  const { bride, groom } = getCouple(config);
  const skin = getSkin(config?.theme?.id);
  const when = getEventDate(config?.global?.date);
  // A photo is optional: without one the cover is a designed royal page
  const heroImage = props.backgroundImageUrl || '';

  useBuilderSafeGSAP(
    // Entrance animations — always run
    () => {
      const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

      tl.from('.hero-bg', {
        scale: 1.12,
        duration: 3,
        ease: 'power2.out'
      })
      .from('.hero-reveal', {
        y: 30,
        opacity: 0,
        duration: 1.2,
        stagger: 0.14,
      }, "-=2.6");
    },
    // Scroll-triggered — only in live mode
    () => {
      gsap.to('.hero-bg', {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });

      gsap.to(textRef.current, {
        yPercent: -20,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden royal-night text-center">
      {/* Background: the couple's photo under a maroon veil, or a slowly turning mandala */}
      <div className="absolute -top-[6%] left-0 w-full h-[112%] hero-bg will-change-transform" aria-hidden="true">
        {heroImage ? (
          <>
            <img src={heroImage} alt="" className="w-full h-full object-cover object-top" />
            <div className="absolute inset-0" style={{ background: 'color-mix(in srgb, var(--theme-primary) 35%, rgba(11, 2, 4, 0.72))' }} />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_transparent_20%,_rgba(11,2,4,0.85)_100%)]" />
          </>
        ) : (
          <>
            <div className={`absolute inset-0 ${skin.pattern}`} />
            <Mandala className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] max-w-[900px] aspect-square text-[var(--theme-secondary)] opacity-[0.14] animate-slow-spin" petals={28} />
          </>
        )}
      </div>

      {/* Jharokha arch framing the names */}
      <div className="absolute inset-x-4 sm:inset-x-10 top-6 bottom-6 md:inset-x-auto md:w-[560px] md:left-1/2 md:-translate-x-1/2 pointer-events-none" aria-hidden="true">
        <div className="absolute inset-0 rounded-t-[999px] rounded-b-3xl border-2 border-[var(--theme-secondary)]/70" />
        <div className="absolute inset-[8px] rounded-t-[999px] rounded-b-2xl border border-[var(--theme-secondary)]/35" />
      </div>

      <div ref={textRef} className="relative z-10 w-full max-w-xl px-10 sm:px-16 pt-24 pb-24 will-change-transform">
        <p {...scriptProps(skin)} className="hero-reveal text-[var(--theme-secondary)] text-lg sm:text-xl">{skin.lang === 'hi' ? `॥ ${skin.kicker} ॥` : skin.kicker}</p>
        {config.guestName && (
          <p className="hero-reveal mt-4 font-brand-heading italic text-[#FFF8EC] text-xl sm:text-2xl break-words">Dear {config.guestName},</p>
        )}
        <p className="hero-reveal mt-4 text-[var(--theme-accent)] tracking-[0.28em] uppercase text-[10px] sm:text-xs font-brand-body leading-relaxed">
          {props.subtitle || 'Together with their families'}
        </p>

        <h1 className="mt-6 text-[#FFF8EC]">
          <span className="hero-reveal block font-brand-accent text-[clamp(3.4rem,16vw,6rem)] leading-[1.05] drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]">
            {bride.firstName}
          </span>
          <span className="hero-reveal block font-brand-heading italic text-[var(--theme-secondary)] text-2xl my-1">weds</span>
          <span className="hero-reveal block font-brand-accent text-[clamp(3.4rem,16vw,6rem)] leading-[1.05] drop-shadow-[0_4px_14px_rgba(0,0,0,0.55)]">
            {groom.firstName}
          </span>
        </h1>

        <RoyalDivider className="hero-reveal mt-8" />

        {when && (
          <div className="hero-reveal mt-6">
            <p className="font-brand-heading italic text-[var(--theme-secondary)] text-lg">{props.title || 'Save the Date'}</p>
            <div className="mt-3 inline-flex items-stretch text-[#FFF8EC] font-brand-body">
              <span className="flex items-center px-4 border-y border-[var(--theme-secondary)]/50 text-[10px] sm:text-xs tracking-[0.25em] uppercase">{when.weekday}</span>
              <span className="flex flex-col items-center justify-center px-4 py-1 border-x-2 border-[var(--theme-secondary)]">
                <span className="font-brand-heading text-4xl leading-none text-[var(--theme-secondary)]">{when.day}</span>
                <span className="text-[10px] tracking-[0.25em] uppercase mt-1">{when.month}</span>
              </span>
              <span className="flex items-center px-4 border-y border-[var(--theme-secondary)]/50 text-[10px] sm:text-xs tracking-[0.25em] uppercase">{when.year}</span>
            </div>
            <p className="mt-3 text-[11px] tracking-[0.25em] uppercase text-[#FFF8EC]/70 font-brand-body">{when.time} onwards</p>
          </div>
        )}
      </div>

      {/* Scroll cue */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1 text-[var(--theme-secondary)]" aria-hidden="true">
        <span className="text-[9px] tracking-[0.35em] uppercase font-brand-body opacity-70">Scroll</span>
        <svg viewBox="0 0 24 24" className="w-5 h-5 motion-safe:animate-[royal-bob_1.8s_ease-in-out_infinite]" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 9l6 6 6-6" /></svg>
      </div>
    </section>
  );
}
