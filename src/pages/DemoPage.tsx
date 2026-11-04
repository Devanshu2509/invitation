import { useEffect } from 'react';
import { useParams, useNavigate, useSearchParams } from 'react-router-dom';
import { ThemeProvider } from '../core/ThemeProvider';
import { EventRenderer } from '../core/EventRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { ChevronLeft } from 'lucide-react';
import { THEME_DEFAULTS } from '../core/ThemeDefaults';
import { Mandala } from '../components/ui/Ornaments';
import { guestNameFromSearch } from '../core/guestLinks';

/**
 * DemoPage — A stateless public preview for themes.
 * Pulls from THEME_DEFAULTS dynamically.
 * `?embed=1` hides the preview badge so the page can be shown inside an iframe.
 */
export default function DemoPage() {
  const { themeId } = useParams();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const isEmbed = searchParams.get('embed') === '1';
  const guestName = guestNameFromSearch(searchParams);
  const { setConfig, setMode } = useBuilderStore();

  useEffect(() => {
    const config = THEME_DEFAULTS[themeId || 'royal-indian'];
    if (config) {
      // Mock some principal names if missing for demo
      const demoConfig = {
        ...config,
        title: `Demo: ${themeId}`.replace('-', ' '),
        guestName: guestName || undefined,
        global: {
          ...config.global,
          date: new Date(Date.now() + 86400000 * 30).toISOString(),
        }
      };

      setConfig(demoConfig);
      setMode('live');
    } else {
      navigate('/');
    }
  }, [themeId, guestName, setConfig, setMode, navigate]);

  // Embedded previews are small, so hide the scrollbar that would eat into them
  useEffect(() => {
    if (!isEmbed) return;
    const root = document.documentElement;
    root.style.scrollbarWidth = 'none';
    return () => { root.style.scrollbarWidth = ''; };
  }, [isEmbed]);

  const handleExit = () => {
    // Return to wherever the visitor came from (home page or dashboard)
    if (window.history.length > 1) navigate(-1);
    else navigate('/');
  };

  return (
    <ThemeProvider>
      <div className="relative">
        {!isEmbed && (
          <div className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] w-max max-w-[calc(100vw-2rem)]">
            <div className="flex items-center gap-4 pl-3 pr-5 py-2.5 bg-maroon-deep/95 backdrop-blur-md text-ivory rounded-full border border-gold-light/40 shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] font-body">
              <Mandala petals={12} className="w-7 h-7 text-gold-light" />
              <span className="text-[0.65rem] tracking-[0.26em] uppercase text-gold-light">Theme preview</span>
              <span className="w-px h-5 bg-gold-light/30" />
              <button
                onClick={handleExit}
                className="flex items-center gap-1.5 text-[0.65rem] tracking-[0.22em] uppercase text-ivory/80 hover:text-ivory transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5" />
                Exit
              </button>
            </div>
          </div>
        )}

        <EventRenderer />
      </div>
    </ThemeProvider>
  );
}
