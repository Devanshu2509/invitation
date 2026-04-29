import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// Reusable Mandala SVG Component
const MandalaPattern = ({ className }) => (
  <svg 
    viewBox="0 0 512 512" 
    fill="currentColor" 
    className={`absolute pointer-events-none opacity-10 text-[#D4AF37] ${className}`}
  >
    <path d="M256 0c15 35 30 55 60 70-30 15-45 35-60 70-15-35-30-55-60-70 30-15 45-35 60-70zm120 40c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm-240 0c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm120 120c45 0 90 15 130 40-20 30-20 70 0 100-40 25-85 40-130 40s-90-15-130-40c20-30 20-70 0-100 40-25 85-40 130-40zm0 40c-35 0-65 20-80 50 15 30 45 50 80 50s65-20 80-50c-15-30-45-50-80-50zM40 160c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm392 0c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zM256 372c15 35 30 55 60 70-30 15-45 35-60 70-15-35-30-55-60-70 30-15 45-35 60-70zm120 40c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50zm-240 0c10 25 20 40 40 50-20 10-30 25-40 50-10-25-20-40-40-50 20-10 30-25 40-50z" />
    <path d="M256 96a160 160 0 1 0 0 320 160 160 0 0 0 0-320zm0 280a120 120 0 1 1 0-240 120 120 0 0 1 0 240z" opacity="0.5"/>
    <path d="M256 136a120 120 0 1 0 0 240 120 120 0 0 0 0-240zm0 200a80 80 0 1 1 0-160 80 80 0 0 1 0 160z" opacity="0.3"/>
  </svg>
);

export default function RoyalIntro({ data }) {
  const sectionRef = useRef(null);

  useGSAP(() => {
    // Elegant stagger reveal for the arched frames and text
    gsap.from(".reveal-item", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      stagger: 0.3,
      ease: "power3.out",
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
      }
    });

    // Subtle continuous rotation for the mandalas to make the background feel alive
    gsap.to(".mandala-spin-slow", {
      rotate: 360,
      duration: 60,
      repeat: -1,
      ease: "linear",
    });

    gsap.to(".mandala-spin-reverse", {
      rotate: -360,
      duration: 80,
      repeat: -1,
      ease: "linear",
    });

  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 relative overflow-hidden bg-gradient-to-br from-[#FDF9F1] via-[#F8EFE1] to-[#F3E3CF]">
      
      {/* 1. Royal Mandala Corner Decorations (like your reference image) */}
      <MandalaPattern className="w-96 h-96 -top-32 -left-32 mandala-spin-slow" />
      <MandalaPattern className="w-[30rem] h-[30rem] -bottom-48 -right-48 mandala-spin-reverse opacity-15" />
      
      {/* Small floating accents */}
      <MandalaPattern className="w-48 h-48 top-1/4 -right-24 mandala-spin-slow opacity-5" />
      <MandalaPattern className="w-64 h-64 bottom-1/4 -left-32 mandala-spin-reverse opacity-5" />

      {/* 2. Optional: A subtle noise overlay to give it a textured paper feel */}
      <div className="absolute inset-0 opacity-[0.03] mix-blend-multiply pointer-events-none" style={{ backgroundImage: 'url("https://www.transparenttextures.com/patterns/cream-paper.png")' }}></div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Header Section */}
        <div className="text-center mb-20 reveal-item">
          <p className="text-[#B88A44] tracking-[0.2em] text-xs uppercase mb-4 font-sans font-semibold">
            With Divine Blessings
          </p>
          <h2 className="text-4xl md:text-6xl font-serif text-[#7B1113] mb-6 drop-shadow-sm">
            Two Hearts, One Journey
          </h2>
          <div className="flex justify-center items-center gap-4">
            {/* Elegant divider */}
            <div className="flex items-center gap-2">
              <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-transparent to-[#D4AF37]"></div>
              <span className="text-[#D4AF37] text-xl">✤</span>
              <div className="h-[1px] w-12 md:w-24 bg-gradient-to-l from-transparent to-[#D4AF37]"></div>
            </div>
          </div>
        </div>

        {/* Profiles Section */}
        <div className="flex flex-col md:flex-row justify-center items-center gap-12 md:gap-24 relative">
          
          {/* Subtle connecting line behind the profiles (desktop only) */}
          {/* <div className="hidden md:block absolute top-1/2 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-[#D4AF37]/30 to-transparent -z-10"></div> */}

          {/* Groom Profile */}
          <div className="reveal-item flex flex-col items-center group relative">
            <div className="p-3 bg-gradient-to-br from-[#D4AF37]/20 to-transparent rounded-t-[160px] rounded-b-2xl mb-8 transition-all duration-500 group-hover:from-[#D4AF37]/40 shadow-lg">
              <div className="w-64 h-80 md:w-[19rem] md:h-[26rem] overflow-hidden rounded-t-[150px] rounded-b-xl relative border-[3px] border-[#FCF9F2]">
                <div className="absolute inset-0 bg-[#7B1113]/10 mix-blend-overlay z-10 transition-opacity duration-300 group-hover:opacity-0"></div>
                <img 
                  src={data.groom.image} 
                  alt="Groom" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-[#4A1A1A] mb-2">{data.groom.name}</h3>
            <p className="text-xs tracking-widest text-[#B88A44] font-sans uppercase mb-1">The Groom</p>
            <p className="text-sm text-gray-500 font-serif italic text-center max-w-[250px]">
              S/o {data.groom.parents}
            </p>
          </div>

          {/* Elegant Custom Ampersand SVG */}
          <div className="reveal-item w-20 h-20 md:w-50 md:h-50 text-[#D4AF37] opacity-90 drop-shadow-md pb-8 md:pb-16">
            <svg 
              viewBox="0 0 864 864" 
              fill="currentColor" 
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              <g transform="translate(0.000000,864.000000) scale(0.100000,-0.100000)">
                <path d="M4196 6834 c-432 -78 -814 -398 -945 -789 -51 -153 -64 -254 -59 -465 4 -155 9 -204 32 -303 54 -235 145 -452 307 -734 230 -400 656 -928 1128 -1398 105 -104 191 -194 191 -199 0 -19 -180 -172 -370 -313 -451 -336 -889 -510 -1225 -489 -136 8 -213 28 -325 83 -78 39 -109 61 -175 128 -50 51 -99 113 -129 166 -101 172 -123 197 -166 184 -105 -33 -11 -339 164 -532 100 -110 232 -189 401 -238 111 -33 341 -45 474 -26 496 73 1001 338 1462 770 42 39 82 71 89 71 6 0 152 -132 323 -293 398 -375 612 -564 717 -633 72 -48 172 -31 224 39 16 21 21 43 21 87 0 70 -16 95 -101 160 -114 86 -569 485 -938 822 -47 43 -52 29 59 158 296 342 572 794 744 1217 51 126 53 172 12 214 -36 36 -86 39 -126 7 -18 -14 -57 -82 -110 -193 -180 -375 -407 -720 -698 -1059 -59 -69 -111 -126 -115 -126 -12 0 -653 647 -797 805 -197 216 -353 420 -520 680 -351 548 -425 1112 -199 1524 168 306 512 496 864 478 166 -9 307 -60 476 -173 143 -94 237 -215 298 -380 33 -90 51 -112 80 -101 52 20 39 175 -29 323 -119 260 -347 445 -642 520 -112 28 -267 31 -397 8z"></path>
                <path d="M5236 5919 c-38 -30 -54 -102 -62 -274 -6 -144 -7 -152 -36 -197 -17 -27 -31 -48 -33 -48 -1 0 -2 25 -1 56 1 49 -2 58 -27 80 -34 29 -62 30 -105 4 -43 -26 -81 -108 -122 -258 -17 -63 -38 -129 -48 -147 -14 -27 -148 -145 -165 -145 -3 0 1 17 9 38 17 49 17 77 -1 111 -17 33 -33 41 -83 41 -43 0 -82 -22 -135 -76 -69 -70 -114 -160 -148 -289 -16 -66 -38 -128 -47 -138 -9 -11 -61 -51 -115 -89 -109 -77 -137 -104 -137 -129 0 -58 98 -12 270 127 36 29 106 79 155 111 110 72 182 93 322 93 187 0 282 30 318 101 20 38 12 83 -18 104 -29 20 -140 20 -201 -1 -26 -9 -49 -15 -51 -12 -5 5 155 133 190 151 49 24 103 37 225 52 126 15 188 36 237 82 55 52 57 121 3 143 -38 16 -83 8 -189 -36 -47 -18 -86 -32 -88 -30 -2 2 7 16 20 32 42 50 118 173 147 237 58 129 62 247 9 299 -33 33 -57 35 -93 7z m74 -116 c0 -36 -38 -138 -65 -175 -16 -22 -17 -19 -10 67 4 54 15 108 27 135 18 43 20 44 34 26 8 -11 14 -35 14 -53z m-262 -356 c6 -46 -42 -128 -127 -218 l-79 -84 75 155 c42 85 80 161 86 168 17 21 42 9 45 -21z m367 -107 c17 -27 -127 -100 -197 -100 -11 0 -53 -11 -95 -25 -42 -14 -78 -24 -80 -21 -8 8 112 75 187 104 138 54 172 62 185 42z m-817 -264 c8 -42 -57 -142 -148 -230 -128 -121 -137 -124 -92 -29 67 139 83 165 142 225 59 61 91 72 98 34z m360 -124 c7 -5 10 -15 7 -24 -7 -18 -68 -53 -110 -63 -46 -11 -249 -44 -252 -41 -6 6 165 91 226 112 69 25 107 29 129 16z"></path>
                <path d="M3580 4223 c-35 -21 -96 -68 -135 -104 -38 -36 -84 -74 -102 -83 -54 -27 -171 -47 -324 -55 -118 -6 -152 -11 -180 -27 -72 -42 -76 -109 -9 -146 29 -16 50 -19 127 -16 89 4 92 3 76 -14 -9 -10 -63 -50 -121 -89 l-104 -71 -102 -14 c-141 -18 -277 -49 -324 -73 -57 -29 -92 -74 -92 -120 0 -89 95 -102 247 -34 30 12 56 23 58 23 3 0 -21 -31 -52 -69 -69 -82 -116 -158 -150 -243 -33 -81 -36 -199 -6 -250 26 -45 64 -65 99 -53 66 24 84 95 84 326 l0 158 55 58 c52 56 54 57 55 31 0 -35 32 -68 65 -68 36 0 95 27 129 58 53 49 122 167 150 254 l27 85 83 66 c46 36 96 73 111 83 l27 18 -6 -31 c-23 -104 15 -154 82 -107 37 25 181 273 195 335 4 15 26 39 54 59 101 71 130 109 101 138 -20 20 -51 14 -118 -25z m-136 -285 c-62 -123 -111 -188 -141 -188 -22 0 -14 42 17 97 28 48 135 163 153 163 4 0 -9 -33 -29 -72z m-244 7 c0 -8 -106 -53 -177 -75 -69 -21 -158 -27 -168 -10 -11 18 53 39 181 61 71 11 131 23 133 25 6 6 31 5 31 -1z m-300 -425 c-22 -41 -51 -88 -64 -105 -26 -34 -91 -73 -103 -62 -15 16 44 103 121 182 44 44 81 75 83 69 2 -6 -15 -44 -37 -84z m-235 4 c-64 -50 -271 -134 -294 -119 -17 10 -1 33 36 50 35 17 248 83 268 84 6 0 1 -7 -10 -15z m-169 -471 c-8 -112 -24 -193 -36 -193 -38 0 -37 149 0 238 34 79 44 67 36 -45z"></path>
              </g>
            </svg>
          </div>

          {/* Bride Profile */}
          <div className="reveal-item flex flex-col items-center group relative">
             <div className="p-3 bg-gradient-to-bl from-[#D4AF37]/20 to-transparent rounded-t-[160px] rounded-b-2xl mb-8 transition-all duration-500 group-hover:from-[#D4AF37]/40 shadow-lg">
              <div className="w-64 h-80 md:w-[19rem] md:h-[26rem] overflow-hidden rounded-t-[150px] rounded-b-xl relative border-[3px] border-[#FCF9F2]">
                <div className="absolute inset-0 bg-[#7B1113]/10 mix-blend-overlay z-10 transition-opacity duration-300 group-hover:opacity-0"></div>
                <img 
                  src={data.bride.image} 
                  alt="Bride" 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
            </div>
            <h3 className="text-3xl font-serif text-[#4A1A1A] mb-2">{data.bride.name}</h3>
            <p className="text-xs tracking-widest text-[#B88A44] font-sans uppercase mb-1">The Bride</p>
            <p className="text-sm text-gray-500 font-serif italic text-center max-w-[250px]">
              D/o {data.bride.parents}
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}