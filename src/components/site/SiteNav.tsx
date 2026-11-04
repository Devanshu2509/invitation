import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { Mandala } from '../ui/Ornaments';

const LINKS = [
  { href: '#collection', label: 'Designs' },
  { href: '#how', label: 'How it works' },
  { href: '#details', label: 'Details' },
];

/**
 * Floating pill navigation. Transparent over the dark hero, it turns into an
 * ivory pill once the visitor scrolls. On phones the links fold into a sheet.
 */
export default function SiteNav() {
  const { isAuthenticated } = useAuthStore();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);


  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    // The menu is phone-only, where touch scrolling stays native, so locking the body is enough
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  // Menu links close the sheet first, then glide to their section
  const goTo = (href: string) => {
    setOpen(false);
    // Wait for the menu's scroll lock to be released before moving. The menu is
    // phone-only, where scrolling is native, so the browser's own smooth scroll fits.
    setTimeout(() => {
      document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
    }, 50);
  };

  const light = scrolled && !open;

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-[max(0.75rem,env(safe-area-inset-top))] sm:px-6">
      <nav
        className={`mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between gap-3 rounded-full pl-3 pr-2 sm:pl-5 transition-all duration-500 ${
          light
            ? 'bg-ivory/85 border border-sandal shadow-[0_10px_40px_-15px_rgba(62,10,18,0.35)] backdrop-blur-xl'
            : 'bg-white/[0.04] border border-white/10 backdrop-blur-md'
        }`}
      >
        <Link to="/" className="flex items-center gap-2.5" aria-label="Aamantran home" onClick={() => setOpen(false)}>
          <Mandala petals={12} className={`w-8 h-8 transition-colors ${light ? 'text-maroon' : 'text-gold-light'}`} />
          <span className={`font-display text-[1.45rem] font-semibold leading-none transition-colors ${light ? 'text-maroon-deep' : 'text-ivory'}`}>
            Aamantran
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`px-4 py-2 rounded-full text-[0.72rem] tracking-[0.18em] uppercase transition-colors ${
                light ? 'text-ink-soft hover:text-maroon hover:bg-parchment' : 'text-ivory/70 hover:text-ivory hover:bg-white/5'
              }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-1.5">
          {!isAuthenticated && (
            <Link
              to="/login"
              className={`hidden sm:inline-flex px-4 py-2 text-[0.72rem] tracking-[0.18em] uppercase transition-colors ${light ? 'text-ink-soft hover:text-maroon' : 'text-ivory/75 hover:text-ivory'}`}
            >
              Sign in
            </Link>
          )}
          <Link
            to={isAuthenticated ? '/dashboard' : '/signup'}
            className={`${light ? 'btn-royal' : 'btn-gold'} !min-h-0 !py-2.5 !px-4 sm:!px-5 !text-[0.68rem]`}
          >
            {isAuthenticated ? 'My Studio' : 'Get started'}
          </Link>
          <button
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            className={`md:hidden w-11 h-11 flex items-center justify-center rounded-full transition-colors ${light ? 'text-maroon hover:bg-parchment' : 'text-ivory hover:bg-white/10'}`}
          >
            {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Phone menu sheet */}
      <div
        className={`md:hidden fixed inset-0 -z-10 bg-night/95 backdrop-blur-xl transition-opacity duration-400 ${open ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
        onClick={() => setOpen(false)}
      >
        <div className="flex flex-col justify-center h-full px-8 gap-2" onClick={(e) => e.stopPropagation()}>
          {LINKS.map((link, i) => (
            // Buttons, not anchors: Lenis would also handle an anchor click while the page is still locked
            <button
              key={link.href}
              type="button"
              onClick={() => goTo(link.href)}
              className={`text-left font-display text-5xl text-ivory py-2 transition-all duration-500 cursor-pointer ${open ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
              style={{ transitionDelay: open ? `${100 + i * 70}ms` : '0ms' }}
            >
              {link.label}
            </button>
          ))}
          <div className={`mt-10 flex flex-col gap-3 transition-all duration-500 ${open ? 'opacity-100' : 'opacity-0'}`} style={{ transitionDelay: open ? '320ms' : '0ms' }}>
            <Link to={isAuthenticated ? '/dashboard' : '/signup'} onClick={() => setOpen(false)} className="btn-gold w-full">
              {isAuthenticated ? 'Open my studio' : 'Create your invitation'}
            </Link>
            {!isAuthenticated && (
              <Link to="/login" onClick={() => setOpen(false)} className="btn-ghost-light w-full">Sign in</Link>
            )}
          </div>
          <p className="font-deva text-gold-light/60 text-xl mt-12">आमंत्रण</p>
        </div>
      </div>
    </header>
  );
}
