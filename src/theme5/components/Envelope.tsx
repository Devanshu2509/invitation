import { useRef, useState, useEffect } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { getCouple } from '../royalUtils';
import { getSkin, scriptProps } from '../skins';
import { LampEmblem, ConchEmblem, PhulkariEmblem } from './Emblems';

const EMBLEMS = { lamp: LampEmblem, conch: ConchEmblem, phulkari: PhulkariEmblem };

export default function Envelope({ config = {}, props = {}, onOpen, onInitOpen, ...other }: any) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const topHalfRef = useRef<HTMLDivElement | null>(null);
  const bottomHalfRef = useRef<HTMLDivElement | null>(null);
  const sealRef = useRef<HTMLButtonElement | null>(null);

  const [isOpening, setIsOpening] = useState(false);

  const isBuilder = other.mode === 'builder';
  
  // Reset state when switching modes or config changes
  useEffect(() => {
    setIsOpening(false);
    if (containerRef.current) {
      gsap.set(containerRef.current, { opacity: 1, display: 'flex' });
    }
    if (topHalfRef.current) gsap.set(topHalfRef.current, { yPercent: 0 });
    if (bottomHalfRef.current) gsap.set(bottomHalfRef.current, { yPercent: 0 });
    if (sealRef.current) gsap.set(sealRef.current, { scale: 1, opacity: 1 });
  }, [other.mode, config.id]);

  const envelopeColor = props.envelopeColor || '#7B1113';
  const iconColor = props.iconColor || '#D4AF37';
  const buttonText = props.buttonText || 'Tap to Open';
  const { bride, groom } = getCouple(config);
  const skin = getSkin(config?.theme?.id);
  const RegionalEmblem = skin.emblem === 'ganesh' ? null : EMBLEMS[skin.emblem];
  // From a personal link (?to=…): the envelope is addressed to this guest
  const guestName: string = config.guestName || '';

  // Until the seal is broken the page underneath must not scroll; open at the top of the invitation
  useEffect(() => {
    if (isBuilder || isOpening) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [isBuilder, isOpening]);

  const { contextSafe } = useGSAP(() => {
    gsap.set(topHalfRef.current, {
      xPercent: -50,
      yPercent: 0,
      transformOrigin: '50% 50%',
    });

    gsap.set(bottomHalfRef.current, {
      xPercent: -50,
      yPercent: 0,
      transformOrigin: '50% 50%',
    });

    gsap.set(sealRef.current, {
      xPercent: -50,
      yPercent: -50,
      transformOrigin: '50% 50%',
    });
  }, { scope: containerRef });

  const handleOpen = contextSafe(() => {
    if (isOpening || isBuilder) return;
    window.scrollTo(0, 0);
    setIsOpening(true);

    if (onInitOpen) {
      onInitOpen();
    }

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
      scale: 1.08,
      duration: 0.18,
      ease: 'power1.out'
    })
      .to(sealRef.current, {
        scale: 0,
        opacity: 0,
        duration: 0.32,
        ease: 'power2.in'
      })
      .to(topHalfRef.current, {
        yPercent: -110,
        duration: 1.15,
        ease: 'power3.inOut'
      }, '-=0.12')
      .to(bottomHalfRef.current, {
        yPercent: 110,
        duration: 1.15,
        ease: 'power3.inOut'
      }, '<');

    if (!isBuilder) {
      tl.to(containerRef.current, {
        opacity: 0,
        duration: 0.35,
        ease: 'power2.out'
      }, '-=0.35')
        // Fully remove the overlay once open, rather than leaving it invisible on top of the page
        .set(containerRef.current, { display: 'none' });
    }
  });

  return (
    <div
      ref={containerRef}
      className={`${isBuilder ? 'relative h-[80vh] my-12 rounded-3xl shadow-2xl border-4 border-dashed border-[#D4AF37]/40' : 'fixed inset-0 h-[100dvh]'} z-[200] flex flex-col items-center justify-center bg-[radial-gradient(circle_at_center,_#FFFBF0_0%,_#F3E6CC_100%)] overflow-hidden ${isOpening && !isBuilder ? 'pointer-events-none' : ''}`}
    >
      {/* Top Half */}
      <div
        ref={topHalfRef}
        className="absolute top-[-50%] left-1/2 w-[125vw] md:w-[60vw] lg:w-[70vw] h-full rounded-[50%] shadow-[0_10px_40px_rgba(40,0,5,0.35)] overflow-hidden transition-colors duration-500"
        style={{ background: `linear-gradient(180deg, color-mix(in srgb, ${envelopeColor} 70%, black) 0%, ${envelopeColor} 100%)` }}
      >
        <div className={`absolute inset-0 ${skin.pattern}`} aria-hidden="true" />
        <div className="absolute inset-[10px] rounded-[50%] border-2 pointer-events-none" style={{ borderColor: `${iconColor}99` }} aria-hidden="true" />
        <div className="absolute inset-[18px] rounded-[50%] border pointer-events-none" style={{ borderColor: `${iconColor}55` }} aria-hidden="true" />
        <div className="absolute bottom-[11%] md:bottom-[12%] left-1/2 -translate-x-1/2 flex flex-col items-center">
          <div className="w-40 h-40 sm:w-48 sm:h-48 md:w-60 md:h-60 flex items-center justify-center mb-2 transition-colors duration-500 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]" style={{ color: iconColor }}>
            {RegionalEmblem ? <RegionalEmblem className="w-[78%] h-[78%]" /> : (
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 864 864" preserveAspectRatio="xMidYMid meet" className="w-full h-full">
              <g transform="translate(0.000000,864.000000) scale(0.100000,-0.100000)" fill="currentColor" stroke="none">
                <path d="M4052 8291 c-51 -24 -252 -217 -252 -242 0 -26 42 -51 73 -44 14 4 54 27 88 51 74 52 109 57 109 18 0 -19 -20 -48 -70 -101 -44 -47 -83 -102 -106 -148 -35 -71 -36 -78 -32 -153 4 -62 10 -89 31 -125 118 -201 469 -249 701 -96 90 60 144 179 133 290 -13 123 -73 220 -161 260 -50 23 -159 25 -209 4 -78 -33 -127 -115 -112 -191 7 -38 58 -99 115 -136 25 -16 25 -16 5 -32 -46 -36 -158 -47 -218 -22 -50 21 -87 70 -87 117 0 54 18 93 93 201 36 51 72 110 81 132 60 144 -52 277 -182 217z"></path>
                <path d="M5068 7576 c-32 -13 -104 -51 -160 -84 -176 -104 -291 -148 -508 -193 -86 -18 -151 -22 -357 -26 -224 -5 -254 -7 -268 -23 -38 -42 17 -98 140 -146 44 -17 77 -19 265 -19 228 0 282 6 480 55 180 45 269 81 417 168 93 54 132 93 159 157 20 50 17 82 -11 110 -31 32 -81 32 -157 1z"></path>
                <path d="M3065 7423 c-219 -49 -383 -177 -469 -365 -50 -108 -61 -167 -60 -308 3 -259 63 -393 365 -806 232 -319 358 -521 399 -639 48 -139 43 -301 -16 -508 -20 -70 -34 -130 -31 -134 13 -12 40 22 79 101 107 213 132 399 79 591 -36 127 -66 185 -255 484 -191 302 -294 502 -363 709 -32 98 -35 113 -31 202 3 85 8 104 40 170 45 94 91 147 176 203 246 162 515 90 639 -169 82 -172 63 -386 -42 -484 l-27 -25 -26 31 c-70 83 -164 95 -250 33 -73 -52 -65 -196 13 -257 77 -61 225 -68 335 -16 166 78 248 252 237 499 -12 254 -145 492 -342 610 -100 60 -198 85 -323 84 -59 -1 -116 -3 -127 -6z"></path>
                <path d="M5276 7223 c-27 -8 -75 -32 -105 -52 -103 -70 -186 -110 -306 -150 -139 -46 -255 -67 -450 -81 -77 -5 -198 -14 -270 -19 -149 -11 -163 -15 -171 -46 -10 -42 17 -78 86 -113 63 -32 70 -33 220 -38 134 -5 178 -3 330 20 231 34 358 64 515 121 147 53 203 83 240 127 74 88 94 205 41 240 -17 12 -77 8 -130 -9z"></path>
                <path d="M5490 6845 c-25 -8 -85 -35 -135 -61 -49 -26 -131 -68 -181 -94 -97 -50 -254 -100 -399 -126 -59 -11 -170 -18 -320 -21 -252 -6 -285 -12 -285 -58 0 -36 26 -57 112 -93 129 -54 263 -63 509 -37 311 33 461 69 624 153 99 51 199 141 229 206 25 54 10 107 -38 130 -40 19 -56 19 -116 1z"></path>
                <path d="M6010 6503 c-107 -17 -245 -100 -309 -186 -69 -93 -102 -226 -44 -175 33 28 210 129 264 150 66 25 227 36 294 19 122 -31 223 -108 273 -211 23 -48 27 -67 27 -145 -1 -71 -5 -100 -23 -138 -52 -115 -115 -176 -617 -597 -360 -302 -435 -368 -435 -382 0 -17 16 -7 272 158 627 405 759 496 843 585 136 144 194 268 195 415 0 238 -161 426 -424 496 -65 17 -241 23 -316 11z"></path>
                <path d="M5323 6359 c-28 -10 -43 -40 -52 -98 l-6 -46 -55 -7 c-148 -21 -181 -28 -213 -43 -45 -21 -64 -63 -51 -113 9 -35 7 -40 -28 -79 -45 -50 -48 -80 -13 -121 44 -52 214 -110 328 -112 l27 0 0 -144 c0 -238 -43 -488 -119 -696 -34 -93 -121 -256 -222 -420 -546 -876 -700 -1149 -766 -1355 -92 -286 -114 -511 -68 -724 19 -89 76 -235 90 -230 12 5 12 14 -5 144 -17 132 -8 358 20 490 32 152 92 321 166 465 62 123 242 412 561 900 234 359 323 535 407 805 114 367 148 793 96 1210 -19 149 -44 194 -97 174z m-46 -259 c8 -25 11 -56 8 -69 -5 -20 -10 -22 -38 -17 -18 4 -75 9 -127 13 -102 6 -130 18 -130 58 0 47 50 64 180 62 l94 -2 13 -45z m-93 -144 c48 -20 76 -54 76 -93 0 -30 -5 -36 -37 -50 -32 -13 -50 -14 -115 -5 -42 6 -99 22 -126 36 -76 39 -79 69 -9 104 50 25 160 29 211 8z"></path>
                <path d="M4263 5937 c115 -67 252 -163 319 -226 135 -127 197 -248 206 -405 4 -80 6 -87 17 -65 22 41 37 140 31 191 -10 69 -40 133 -102 215 -85 111 -195 188 -384 268 -117 49 -147 57 -87 22z"></path>
                <path d="M2433 5806 c-104 -24 -178 -70 -284 -175 -86 -87 -101 -107 -151 -211 -148 -302 -167 -659 -46 -905 119 -246 382 -338 624 -219 189 93 329 272 385 493 28 112 24 286 -8 329 -43 58 -115 32 -257 -91 -153 -133 -293 -407 -207 -407 15 0 56 33 231 186 9 7 21 10 28 5 20 -12 -21 -127 -67 -192 -108 -151 -276 -217 -398 -158 -124 60 -191 244 -180 499 7 172 46 297 134 432 53 81 95 117 190 165 65 32 78 35 128 30 68 -7 107 -33 136 -93 20 -43 22 -55 16 -177 l-6 -130 21 19 c85 74 142 181 158 294 23 160 -27 257 -152 295 -75 23 -219 28 -295 11z"></path>
                <path d="M4105 5730 c16 -54 54 -128 83 -161 24 -28 34 -51 42 -105 15 -91 48 -163 103 -218 65 -65 118 -89 197 -90 45 -1 69 -6 78 -16 10 -13 15 -12 32 8 21 25 50 111 50 146 0 98 -72 177 -226 252 -69 34 -132 73 -169 106 -32 29 -53 43 -47 32 21 -40 120 -121 205 -169 137 -76 200 -162 182 -246 -6 -28 -7 -27 -38 33 -42 85 -104 143 -215 203 -101 54 -181 120 -245 200 -28 36 -38 43 -32 25z m269 -309 c4 -5 -1 -22 -11 -38 -21 -38 -11 -77 32 -120 28 -28 40 -33 78 -33 25 0 57 4 71 10 21 8 27 6 37 -11 6 -11 8 -23 6 -26 -14 -13 -81 -20 -121 -11 -93 20 -196 152 -213 273 l-6 48 61 -42 c33 -22 63 -45 66 -50z"></path>
                <path d="M3875 4879 c-51 -52 -159 -99 -245 -105 -99 -7 -120 -12 -120 -27 0 -14 145 -147 160 -147 16 0 140 49 171 67 24 14 34 33 53 93 28 87 35 142 21 147 -6 2 -24 -11 -40 -28z"></path>
                <path d="M5552 4735 c-51 -13 -120 -38 -155 -55 -78 -40 -159 -91 -153 -97 2 -3 31 1 63 8 94 21 285 16 362 -11 149 -50 240 -156 266 -306 16 -99 -39 -245 -126 -331 -103 -103 -195 -133 -402 -133 -148 0 -409 -16 -467 -29 l-35 -8 50 -22 c225 -100 350 -202 453 -374 113 -187 180 -464 169 -691 -8 -173 -60 -300 -183 -454 -185 -231 -423 -332 -785 -332 -126 0 -256 17 -358 47 -307 89 -552 353 -674 728 -71 214 -92 383 -84 655 10 324 56 557 169 854 27 70 46 131 42 135 -9 9 -103 -98 -179 -204 -176 -246 -270 -528 -282 -850 -12 -330 38 -645 136 -850 97 -205 327 -464 533 -601 79 -53 247 -134 338 -164 363 -117 825 -26 1225 244 33 22 102 81 154 131 257 248 377 580 342 943 -15 156 -44 269 -115 451 -31 80 -53 147 -49 151 4 4 44 34 89 68 98 75 160 150 218 262 114 221 124 405 32 588 -67 132 -174 221 -311 257 -83 21 -175 18 -283 -10z"></path>
                <path d="M6395 4708 c-11 -6 -37 -27 -58 -47 -85 -81 -109 -294 -54 -461 86 -257 204 -360 444 -390 142 -18 321 20 449 95 78 46 188 142 213 185 28 50 33 113 9 136 -38 38 -112 12 -310 -108 -225 -136 -329 -151 -430 -60 -22 20 -48 53 -59 75 -28 53 -49 157 -49 242 -1 102 -16 196 -43 257 -37 84 -65 102 -112 76z"></path>
                <path d="M3811 4602 c-68 -31 -123 -61 -122 -65 1 -13 314 -288 339 -298 28 -11 58 3 67 30 4 13 -23 85 -76 203 -45 101 -82 184 -83 185 -1 1 -57 -24 -125 -55z"></path>
                <path d="M6925 4640 c-72 -17 -142 -75 -169 -142 -9 -21 -16 -63 -16 -95 0 -107 62 -189 166 -219 225 -65 399 198 247 375 -54 63 -154 99 -228 81z"></path>
                <path d="M2075 4206 c-366 -70 -677 -345 -794 -701 -87 -267 -78 -634 25 -954 37 -114 145 -324 221 -430 206 -286 580 -563 916 -677 220 -76 376 -103 622 -111 269 -8 572 24 745 80 42 14 29 15 -205 16 -488 2 -760 57 -1070 214 -374 190 -653 454 -809 766 -94 187 -146 395 -161 641 -12 194 35 384 126 516 240 347 692 459 1001 248 177 -120 292 -322 292 -509 -1 -116 -33 -212 -119 -353 l-27 -43 39 16 c144 60 242 176 278 327 22 92 19 258 -5 352 -70 273 -320 503 -639 588 -98 26 -334 34 -436 14z"></path>
                <path d="M6235 3693 c-78 -17 -169 -50 -218 -80 -32 -19 -57 -37 -55 -38 2 -2 47 -11 99 -19 382 -62 709 -300 838 -611 106 -253 67 -596 -94 -839 -169 -255 -545 -447 -1045 -535 -166 -29 -245 -38 -625 -66 -606 -45 -792 -70 -980 -132 -326 -107 -504 -262 -522 -454 -13 -138 90 -335 261 -497 121 -114 158 -124 55 -14 -73 77 -112 136 -139 209 -80 214 -13 415 170 508 30 15 110 38 193 55 290 59 544 86 922 100 758 28 1055 72 1405 207 377 145 625 353 729 614 139 347 132 705 -20 1026 -172 361 -488 576 -843 572 -61 -1 -120 -3 -131 -6z"></path>
              </g>
            </svg>
            )}
          </div>
          <p {...scriptProps(skin)} className="tracking-wide text-base md:text-lg whitespace-nowrap transition-colors duration-500" style={{ ...scriptProps(skin).style, color: iconColor }}>
            {skin.invocation}
          </p>
        </div>
      </div>

      <button
        ref={sealRef}
        onClick={handleOpen}
        aria-label="Open the invitation"
        className="absolute top-1/2 left-1/2 z-20 w-24 h-24 md:w-28 md:h-28 rounded-full flex flex-col items-center justify-center text-white text-sm italic font-cormorant cursor-pointer hover:brightness-110 transition-all duration-300 group drop-shadow-[0_10px_16px_rgba(60,0,5,0.55)] motion-safe:animate-[royal-glow_2.4s_ease-in-out_infinite]"
      >
        <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
          <path fill="url(#waxGradient)" d="M50 2 C65 1, 78 8, 88 18 C95 28, 99 42, 97 55 C95 70, 85 85, 70 93 C55 99, 38 98, 25 88 C12 78, 4 60, 2 45 C0 30, 8 18, 18 10 C30 2, 40 3, 50 2 Z"/>
          <path fill="none" stroke="#b31217" strokeWidth="4" d="M50 8 C62 7, 72 13, 80 21 C86 29, 89 40, 88 50 C87 62, 79 74, 66 80 C54 85, 41 84, 30 76 C19 68, 13 53, 11 40 C10 28, 16 18, 24 12 C34 5, 42 9, 50 8 Z"/>
          <defs>
            <radialGradient id="waxGradient" cx="30%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#d9181e" />
              <stop offset="50%" stopColor="#9e0c10" />
              <stop offset="100%" stopColor="#5c0000" />
            </radialGradient>
          </defs>
        </svg>
        <span className="relative z-10 leading-tight group-hover:scale-105 transition-transform duration-300 text-center text-white/95 uppercase tracking-[0.2em] text-[10px] font-bold">
          {buttonText.split(' ').map((word: string, i: number) => (
            <span key={i} className="block">{word}</span>
          ))}
        </span>
      </button>

      {/* Bottom Half */}
      <div
        ref={bottomHalfRef}
        className="absolute bottom-[-50%] left-1/2 w-[125vw] md:w-[60vw] lg:w-[70vw] h-full rounded-[50%] shadow-[0_-10px_40px_rgba(40,0,5,0.35)] overflow-hidden transition-colors duration-500"
        style={{ background: `linear-gradient(0deg, color-mix(in srgb, ${envelopeColor} 70%, black) 0%, ${envelopeColor} 100%)` }}
      >
        <div className={`absolute inset-0 ${skin.pattern}`} aria-hidden="true" />
        <div className="absolute inset-[10px] rounded-[50%] border-2 pointer-events-none" style={{ borderColor: `${iconColor}99` }} aria-hidden="true" />
        <div className="absolute inset-[18px] rounded-[50%] border pointer-events-none" style={{ borderColor: `${iconColor}55` }} aria-hidden="true" />
        <div className="absolute top-[13%] md:top-[14%] left-1/2 -translate-x-1/2 w-full px-10 flex flex-col items-center text-center" style={{ color: iconColor }}>
          {guestName ? (
            // A personal link: the envelope is addressed to the guest, as a card would be
            <>
              <p className="text-[10px] tracking-[0.32em] uppercase opacity-80 font-[Jost,sans-serif]">Specially for</p>
              <p className="font-brand-accent text-[2.4rem] sm:text-5xl leading-tight mt-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)] break-words max-w-full">
                {guestName}
              </p>
              <p className="mt-2 font-brand-heading italic text-base opacity-90">
                from {bride.firstName} &amp; {groom.firstName}
              </p>
            </>
          ) : (
            <>
              <p {...scriptProps(skin)} className="text-lg md:text-xl">{skin.kicker}</p>
              <p className="font-brand-accent text-[2.6rem] sm:text-5xl leading-tight mt-1 drop-shadow-[0_2px_6px_rgba(0,0,0,0.35)]">
                {bride.firstName} <span className="text-3xl align-middle">&amp;</span> {groom.firstName}
              </p>
            </>
          )}
          <p className="mt-3 text-[10px] tracking-[0.32em] uppercase opacity-80 font-[Jost,sans-serif]">Tap the seal to open</p>
          <p className="mt-6 text-sm italic font-brand-heading opacity-60">
            An invite crafted by <span className="not-italic tracking-wide">Aamantran</span>
          </p>
        </div>
      </div>
    </div>
  );
}