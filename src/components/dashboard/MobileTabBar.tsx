import { Plus } from 'lucide-react';
import { NAV_ITEMS, PHONE_TAB_IDS } from './navItems';

interface MobileTabBarProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  onNewEvent: () => void;
}

// Four tabs around the centre button; the rest are reached from Home and the avatar
const TABS = NAV_ITEMS.filter((item) => PHONE_TAB_IDS.includes(item.id));

/** App-style bottom navigation for phones, with a raised button to start a new invitation. */
export default function MobileTabBar({ activeTab, onTabChange, onNewEvent }: MobileTabBarProps) {
  const renderTab = (item: (typeof TABS)[number]) => {
    const Icon = item.icon;
    const isActive = activeTab === item.id;
    return (
      <button
        key={item.id}
        onClick={() => onTabChange(item.id)}
        aria-current={isActive ? 'page' : undefined}
        className="flex-1 flex flex-col items-center justify-center gap-1 py-2 cursor-pointer"
      >
        <Icon className={`w-[22px] h-[22px] transition-colors ${isActive ? 'text-gold-light' : 'text-ivory/45'}`} strokeWidth={1.6} />
        <span className={`text-[0.6rem] tracking-[0.12em] uppercase transition-colors ${isActive ? 'text-gold-pale' : 'text-ivory/45'}`}>
          {item.label}
        </span>
      </button>
    );
  };

  return (
    <nav className="md:hidden fixed inset-x-0 bottom-0 z-40 px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))]" aria-label="Dashboard">
      <div className="relative flex items-stretch h-[68px] rounded-[26px] bg-royal-night border border-gold-light/20 shadow-[0_20px_40px_-12px_rgba(22,5,10,0.6)] px-1">
        {TABS.slice(0, 2).map(renderTab)}
        <div className="w-20 shrink-0 flex justify-center">
          <button
            onClick={onNewEvent}
            aria-label="New invitation"
            className="-mt-6 w-16 h-16 rounded-full bg-gradient-to-br from-gold-pale via-[#D4A853] to-gold text-night flex items-center justify-center shadow-[0_12px_28px_-6px_rgba(217,168,83,0.75)] ring-4 ring-parchment active:scale-95 transition-transform cursor-pointer"
          >
            <Plus className="w-7 h-7" strokeWidth={2} />
          </button>
        </div>
        {TABS.slice(2).map(renderTab)}
      </div>
    </nav>
  );
}
