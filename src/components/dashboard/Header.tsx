import { Link } from 'react-router-dom';
import { useAuthStore } from '../../store/useAuthStore';
import { Mandala } from '../ui/Ornaments';

interface HeaderProps {
  title: string;
  onOpenSettings: () => void;
}

export default function Header({ title, onOpenSettings }: HeaderProps) {
  const { user } = useAuthStore();
  const displayName = user?.full_name || user?.email?.split('@')[0] || 'Guest';

  return (
    <header className="shrink-0 bg-ivory/85 backdrop-blur-xl border-b border-sandal pt-[env(safe-area-inset-top)] md:pt-0 sticky top-0 z-30">
      <div className="h-16 md:h-20 flex items-center justify-between gap-4 px-4 sm:px-8">
        {/* Brand on phones, where there is no sidebar */}
        <Link to="/" className="md:hidden flex items-center gap-2" aria-label="Aamantran home">
          <Mandala petals={12} className="w-8 h-8 text-maroon" />
          <span className="font-display text-[1.4rem] font-semibold text-maroon-deep">Aamantran</span>
        </Link>

        <p className="hidden md:block text-[0.7rem] tracking-[0.24em] uppercase text-ink-soft">
          Studio <span className="text-gold mx-2">/</span> <span className="text-maroon">{title}</span>
        </p>

        <button onClick={onOpenSettings} className="flex items-center gap-3 shrink-0 cursor-pointer group" aria-label="Account settings">
          <span className="hidden sm:flex flex-col items-end leading-tight">
            <span className="font-display text-lg text-ink group-hover:text-maroon transition-colors">{displayName}</span>
            <span className="text-[0.68rem] text-ink-soft">{user?.email}</span>
          </span>
          <span className="w-10 h-10 rounded-full bg-gradient-to-br from-kumkum to-maroon-deep text-gold-pale flex items-center justify-center font-display text-xl ring-2 ring-gold-light/60 ring-offset-2 ring-offset-ivory">
            {displayName[0]?.toUpperCase()}
          </span>
        </button>
      </div>
    </header>
  );
}
