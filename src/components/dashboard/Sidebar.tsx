import { LogOut, Plus } from 'lucide-react';
import { useAuthStore } from '../../store/useAuthStore';
import { useNavigate, Link } from 'react-router-dom';
import { Mandala } from '../ui/Ornaments';
import { NAV_ITEMS } from './navItems';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onNewEvent: () => void;
}

export default function Sidebar({ activeTab, setActiveTab, onNewEvent }: SidebarProps) {
  const { logout } = useAuthStore();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <aside className="hidden md:flex w-64 shrink-0 bg-royal-night text-ivory flex-col h-full relative isolate overflow-hidden">
      <div className="absolute inset-0 jaali-overlay -z-10" />
      <Mandala className="absolute -left-24 -bottom-24 w-72 h-72 text-gold-light/10 -z-10" petals={20} />

      <Link to="/" className="h-20 flex items-center gap-2.5 px-6" aria-label="Aamantran home">
        <Mandala petals={12} className="w-8 h-8 text-gold-light" />
        <span className="font-display text-[1.5rem] font-semibold">Aamantran</span>
      </Link>

      <div className="px-4 mt-2">
        <button onClick={onNewEvent} className="btn-gold w-full">
          <Plus className="w-4 h-4" />
          New invitation
        </button>
      </div>

      <nav className="flex-1 py-8 px-3 space-y-1">
        {NAV_ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-full text-[0.74rem] tracking-[0.16em] uppercase transition-all cursor-pointer ${
                isActive
                  ? 'bg-white/[0.08] text-gold-pale shadow-[inset_0_0_0_1px_rgba(217,183,106,0.25)]'
                  : 'text-ivory/55 hover:text-ivory hover:bg-white/[0.04]'
              }`}
            >
              <Icon className={`w-[18px] h-[18px] ${isActive ? 'text-gold-light' : 'text-ivory/40'}`} strokeWidth={1.6} />
              {item.label}
              {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-gold-light shadow-[0_0_8px_2px_rgba(217,183,106,0.6)]" />}
            </button>
          );
        })}
      </nav>

      <div className="p-3 border-t border-gold-light/10">
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3.5 px-4 py-3 rounded-full text-[0.74rem] tracking-[0.16em] uppercase text-ivory/55 hover:text-ivory hover:bg-white/[0.04] transition-colors cursor-pointer"
        >
          <LogOut className="w-[18px] h-[18px] text-ivory/40" strokeWidth={1.6} />
          Sign out
        </button>
      </div>
    </aside>
  );
}
