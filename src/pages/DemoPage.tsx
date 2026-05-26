import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ThemeProvider } from '../core/ThemeProvider';
import { EventRenderer } from '../core/EventRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { ChevronLeft, Wand2 } from 'lucide-react';
import { THEME_DEFAULTS } from '../core/ThemeDefaults';

/**
 * DemoPage — A stateless public preview for themes.
 * Pulls from THEME_DEFAULTS dynamically.
 */
export default function DemoPage() {
  const { themeId } = useParams();
  const navigate = useNavigate();
  const { setConfig, setMode } = useBuilderStore();

  useEffect(() => {
    const config = THEME_DEFAULTS[themeId || 'royal-indian'];
    if (config) {
      // Mock some principal names if missing for demo
      const demoConfig = {
        ...config,
        title: `Demo: ${themeId}`.replace('-', ' '),
        global: {
          ...config.global,
          date: new Date(Date.now() + 86400000 * 30).toISOString(),
        }
      };
      
      setConfig(demoConfig);
      setMode('live'); 
    } else {
      navigate('/dashboard/demos');
    }
  }, [themeId, setConfig, setMode, navigate]);

  return (
    <ThemeProvider>
      <div className="relative">
        {/* Floating Demo Badge */}
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] animate-in slide-in-from-top-4 duration-700">
          <div className="bg-white/90 backdrop-blur-xl border border-slate-200 px-8 py-4 rounded-[24px] flex items-center gap-6 shadow-2xl">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200">
                <Wand2 className="w-4 h-4 text-white" />
              </div>
              <span className="text-slate-900 font-black uppercase text-xs tracking-widest">Theme Preview</span>
            </div>
            <div className="w-[1px] h-6 bg-slate-200"></div>
            <button 
              onClick={() => navigate('/dashboard/demos')}
              className="text-slate-400 hover:text-indigo-600 font-black text-xs uppercase tracking-widest flex items-center gap-2 transition-all"
            >
              <ChevronLeft className="w-4 h-4" />
              Exit Preview
            </button>
          </div>
        </div>

        <EventRenderer />
      </div>
    </ThemeProvider>
  );
}
