import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Eye } from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';
import { Mandala, ArchFrame } from '../components/ui/Ornaments';
import { ThemePreview } from '../components/ui/ThemePreview';
import { Reveal } from '../components/ui/Reveal';
import SiteNav from '../components/site/SiteNav';
import SmoothScroll from '../components/site/SmoothScroll';
import DetailTiles from '../components/site/DetailTiles';
import { THEME_CATALOG, OCCASIONS } from '../core/themeCatalog';

const CEREMONIES = [
  'Haldi', 'हल्दी', 'Mehendi', 'मेहंदी', 'Sangeet', 'संगीत', 'Baraat', 'बारात',
  'Pheras', 'फेरे', 'Reception', 'स्वागत', 'Griha Pravesh', 'गृह प्रवेश', 'Birthdays', 'जन्मदिन',
];

const STEPS = [
  { numeral: '१', title: 'Choose a design', text: 'Royal, contemporary or festive. Each one arrives complete with its envelope, music and motion.' },
  { numeral: '२', title: 'Make it yours', text: 'Names, family blessings, ceremonies, venues and photographs, edited live on your phone.' },
  { numeral: '३', title: 'Invite everyone', text: 'Send one graceful link on WhatsApp, or print its QR code on your physical cards.' },
];

const rise = (delay: number) => ({ animationDelay: `${delay}ms` });

export default function Home() {
  const { isAuthenticated } = useAuthStore();
  const startPath = isAuthenticated ? '/dashboard' : '/signup';

  // The phone CTA bar shows between the hero and the closing invitation
  const heroRef = useRef<HTMLElement>(null);
  const closingRef = useRef<HTMLElement>(null);
  const [pastHero, setPastHero] = useState(false);
  const [atClosing, setAtClosing] = useState(false);

  useEffect(() => {
    const heroObserver = new IntersectionObserver(([entry]) => setPastHero(!entry.isIntersecting), { threshold: 0.05 });
    const closingObserver = new IntersectionObserver(([entry]) => setAtClosing(entry.isIntersecting));
    if (heroRef.current) heroObserver.observe(heroRef.current);
    if (closingRef.current) closingObserver.observe(closingRef.current);
    return () => {
      heroObserver.disconnect();
      closingObserver.disconnect();
    };
  }, []);

  const showStickyCta = pastHero && !atClosing;

  return (
    <SmoothScroll>
    <div className="site min-h-screen overflow-x-clip">
      <SiteNav />

      {/* ───────── Hero ───────── */}
      <section ref={heroRef} className="relative isolate bg-royal-night text-ivory overflow-hidden min-h-[100svh]">
        <div className="absolute inset-0 jaali-overlay -z-10" />
        <p
          aria-hidden="true"
          className="absolute -bottom-[0.18em] left-1/2 -translate-x-1/2 font-deva text-[38vw] lg:text-[22vw] leading-none text-gold-light/[0.05] whitespace-nowrap select-none -z-10"
        >
          आमंत्रण
        </p>

        <div className="mx-auto max-w-6xl px-5 sm:px-8 pt-28 sm:pt-36 pb-16 lg:pb-24 grid lg:grid-cols-[1.3fr_1fr] gap-14 lg:gap-8 items-center">
          <div>
            <span className="pill-label text-gold-light/90 animate-rise">Digital invitations · Made in India</span>

            <h1 className="display-xl mt-7 sm:mt-9">
              <span className="block animate-rise" style={rise(100)}>Invite them</span>
              <span className="flex items-center gap-[0.2em] animate-rise" style={rise(240)}>
                <span className="font-body text-[0.2em] tracking-[0.3em] uppercase text-gold-light/80">like</span>
                <span className="italic text-gold-gradient pb-[0.1em] pr-[0.08em]">royalty.</span>
              </span>
            </h1>

            <p className="mt-7 text-[1.05rem] sm:text-lg leading-relaxed text-ivory/70 max-w-[34ch] font-light animate-rise" style={rise(480)}>
              A sealed envelope, blessings from the family and every ceremony in its place. Your invitation, delivered to every guest in one beautiful link.
            </p>

            <div className="mt-9 flex flex-col sm:flex-row gap-3 animate-rise" style={rise(600)}>
              <Link to={startPath} className="btn-gold">
                Create your invitation
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a href="#collection" className="btn-ghost-light">
                <Eye className="w-4 h-4" />
                See the designs
              </a>
            </div>

            <p className="mt-8 flex items-center gap-3 text-[0.72rem] tracking-[0.18em] uppercase text-ivory/45 animate-rise" style={rise(720)}>
              <span className="h-px w-8 bg-gold-light/40" />
              Weddings · Receptions · Birthdays
            </p>
          </div>

          {/* Live invitation in a phone frame */}
          <div className="relative flex justify-center animate-rise" style={rise(400)}>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[130%] aspect-square rounded-full bg-[radial-gradient(circle,rgba(217,183,106,0.28),transparent_62%)] -z-10" />
            <Mandala className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[125%] max-w-[560px] aspect-square text-gold-light/15 animate-slow-spin -z-10" petals={24} />

            {/* Not interactive: an embedded page would swallow swipes meant to scroll this one */}
            <Link
              to="/demo/royal-indian"
              aria-label="Open the Royal Indian invitation"
              className="group relative block w-[min(78vw,300px)] sm:w-[320px] rounded-[2.8rem] p-[9px] bg-gradient-to-b from-[#3a0d16] to-[#1a0509] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.8),0_0_0_1px_rgba(217,183,106,0.35)]"
            >
              <div className="absolute inset-[4px] rounded-[2.55rem] border border-gold-light/30 pointer-events-none z-10" />
              <ThemePreview
                themeId="royal-indian"
                title="Royal Indian invitation, live preview"
                className="rounded-[2.2rem] aspect-[390/800]"
              />
              <span className="absolute left-1/2 -translate-x-1/2 bottom-7 z-10 inline-flex items-center gap-2 rounded-full bg-night/80 backdrop-blur-md border border-gold-light/40 px-4 py-2.5 text-[0.62rem] tracking-[0.2em] uppercase text-gold-pale whitespace-nowrap group-hover:bg-night transition-colors">
                <Eye className="w-3.5 h-3.5" />
                Open the invitation
              </span>
            </Link>

            <div className="hidden sm:flex absolute -left-4 lg:-left-10 top-[18%] items-center gap-2 rounded-full bg-ivory text-maroon-deep px-4 py-2.5 shadow-xl animate-float">
              <span className="w-2 h-2 rounded-full bg-kumkum" />
              <span className="text-[0.66rem] tracking-[0.18em] uppercase">Tap the seal</span>
            </div>
            <div className="hidden sm:flex absolute -right-2 lg:-right-6 bottom-[20%] items-center gap-2 rounded-full bg-gold-pale text-maroon-deep px-4 py-2.5 shadow-xl animate-float" style={{ animationDelay: '1.5s' }}>
              <span className="font-deva text-sm">श्री गणेशाय नमः</span>
            </div>
          </div>
        </div>
      </section>

      {/* ───────── Ceremony marquee ───────── */}
      <div className="bg-maroon-deep border-y border-gold-light/20 py-5 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 items-center">
              {CEREMONIES.map((name, i) => (
                <span key={`${copy}-${i}`} className="flex items-center">
                  <span className={`px-6 text-gold-pale whitespace-nowrap ${i % 2 ? 'font-deva text-2xl' : 'font-display italic text-3xl'}`}>{name}</span>
                  <span className="text-gold-light/50 text-sm">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ───────── Collection ───────── */}
      <section id="collection" className="py-20 sm:py-28 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <span className="pill-label text-maroon">The collection</span>
              <h2 className="display-lg text-maroon-deep mt-6 max-w-[14ch]">
                Designs fit for a <em className="text-maroon">maharaja</em>
              </h2>
            </div>
            <p className="text-ink-soft font-light max-w-[34ch] leading-relaxed">
              Every design is a complete, living invitation. Open one to see exactly what your guests will receive.
            </p>
          </Reveal>
        </div>

        {/* Swipe on phones, a grid on large screens */}
        <div className="snap-row lg:grid lg:grid-cols-4 lg:gap-8 mt-12 px-5 sm:px-8 lg:mx-auto lg:max-w-6xl pb-4 scroll-px-5">
          {THEME_CATALOG.map((theme, i) => (
            <Reveal key={theme.id} delay={i * 90} as="article" className="w-[74vw] sm:w-[46vw] lg:w-auto">
              <Link to={`/demo/${theme.id}`} className="group block">
                <div className="px-2.5 pt-2.5">
                  <ArchFrame className="aspect-[3/4] transition-transform duration-700 group-hover:-translate-y-1.5">
                    <ThemePreview themeId={theme.id} title={`${theme.name} invitation preview`} className="w-full h-full" />
                  </ArchFrame>
                </div>
                <div className="mt-6 flex items-start justify-between gap-3">
                  <div>
                    <p className="eyebrow !text-[0.6rem]">{theme.mood} · {theme.category}</p>
                    <h3 className="font-display text-[1.7rem] leading-tight text-maroon-deep mt-1.5">{theme.name}</h3>
                  </div>
                  <span className="mt-1 w-10 h-10 shrink-0 rounded-full border border-gold/40 flex items-center justify-center text-maroon group-hover:bg-maroon group-hover:text-ivory group-hover:border-maroon transition-colors">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </div>
                <p className="text-sm text-ink-soft font-light leading-relaxed mt-2">{theme.description}</p>
              </Link>
            </Reveal>
          ))}
        </div>
        <p className="lg:hidden text-center text-[0.66rem] tracking-[0.22em] uppercase text-ink-soft/70 mt-4">Swipe to see more →</p>
      </section>

      {/* ───────── How it works ───────── */}
      <section id="how" className="bg-royal-night text-ivory relative overflow-hidden scroll-mt-20">
        <div className="absolute inset-0 jaali-overlay" />
        <div className="relative mx-auto max-w-6xl px-5 sm:px-8 py-20 sm:py-28">
          <Reveal>
            <span className="pill-label text-gold-light/90">How it works</span>
            <h2 className="display-lg mt-6 max-w-[16ch]">
              From your family to theirs, <span className="italic text-gold-gradient">in minutes.</span>
            </h2>
          </Reveal>

          <ol className="mt-14 grid md:grid-cols-3 gap-4 sm:gap-5">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 120} as="li" className="relative rounded-[22px] border border-gold-light/20 bg-white/[0.03] p-7 sm:p-8 overflow-hidden">
                <span className="absolute -right-3 -top-8 font-deva text-[9rem] leading-none text-gold-light/10 select-none" aria-hidden="true">{step.numeral}</span>
                <span className="font-deva text-4xl text-gold-light">{step.numeral}</span>
                <h3 className="font-display text-3xl mt-6">{step.title}</h3>
                <p className="text-ivory/65 font-light leading-relaxed mt-3">{step.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────── Details ───────── */}
      <section id="details" className="py-20 sm:py-28 scroll-mt-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <span className="pill-label text-maroon">In every invitation</span>
            <h2 className="display-lg text-maroon-deep mt-6">The details your guests will remember</h2>
          </Reveal>
          <DetailTiles />
        </div>
      </section>

      {/* ───────── Occasions ───────── */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <span className="pill-label text-maroon">Occasions</span>
          </Reveal>
          <ul className="mt-8 border-t border-sandal">
            {OCCASIONS.map((occasion, i) => (
              <Reveal key={occasion.id} as="li" delay={i * 80} className="border-b border-sandal">
                <Link to={startPath} className="group flex items-center gap-4 sm:gap-8 py-7 sm:py-9">
                  <span className="font-deva text-[clamp(2.2rem,8vw,4.5rem)] leading-none text-maroon group-hover:text-kumkum transition-colors">
                    {occasion.deva}
                  </span>
                  <span className="flex-1 min-w-0 hidden sm:block">
                    <span className="block h-px bg-sandal group-hover:bg-gold transition-colors" />
                  </span>
                  <span className="ml-auto text-right">
                    <span className="block font-display text-2xl sm:text-3xl text-ink">{occasion.label}</span>
                    <span className="block text-xs sm:text-sm text-ink-soft font-light mt-1">{occasion.description}</span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ───────── Closing invitation ───────── */}
      <section ref={closingRef} className="relative isolate bg-royal-night text-ivory overflow-hidden">
        <Mandala className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[150vw] max-w-[900px] aspect-square text-gold-light/10 animate-slow-spin -z-10" petals={28} />
        <div className="mx-auto max-w-3xl px-5 sm:px-8 py-24 sm:py-36 text-center">
          <Reveal>
            <p className="font-deva text-2xl sm:text-3xl text-gold-light">अतिथि देवो भव</p>
            <p className="eyebrow !text-gold-light/60 mt-3">The guest is god</p>
            <h2 className="display-lg mt-8">
              Welcome every guest <span className="italic text-gold-gradient">like family.</span>
            </h2>
            <Link to={startPath} className="btn-gold mt-12 !px-8">
              Begin your invitation
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Reveal>
        </div>
      </section>

      <footer className="bg-night text-ivory/60 border-t border-gold-light/15 pb-[env(safe-area-inset-bottom)]">
        <div className="mx-auto max-w-6xl px-5 sm:px-8 py-10 flex flex-col sm:flex-row items-center justify-between gap-5">
          <Link to="/" className="flex items-center gap-2.5">
            <Mandala petals={12} className="w-8 h-8 text-gold-light" />
            <span className="font-display text-2xl text-ivory">Aamantran</span>
            <span className="font-deva text-gold-light/70">आमंत्रण</span>
          </Link>
          <p className="text-[0.68rem] tracking-[0.2em] uppercase">© 2026 Aamantran · Made in India</p>
        </div>
      </footer>

      {/* ───────── Sticky call to action on phones ───────── */}
      <div
        className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-4 pt-3 pb-[max(0.9rem,env(safe-area-inset-bottom))] bg-gradient-to-t from-ivory via-ivory/95 to-ivory/0 transition-all duration-500 ${
          showStickyCta ? 'translate-y-0 opacity-100' : 'translate-y-full opacity-0 pointer-events-none'
        }`}
      >
        <Link to={startPath} className="btn-royal w-full shadow-2xl">
          Create your invitation
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </div>
    </SmoothScroll>
  );
}
