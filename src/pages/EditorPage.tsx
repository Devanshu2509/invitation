import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ThemeProvider } from '../core/ThemeProvider';
import { EventRenderer } from '../core/EventRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { useAuthStore } from '../store/useAuthStore';
import { Save, ChevronLeft, Loader2, CheckCircle, ExternalLink, Eye } from 'lucide-react';
import api from '../services/api';
import { BuilderPanel } from '../components/builder/BuilderPanel';
import { Loading } from '../components/ui/Loading';
import { THEME_DEFAULTS } from '../core/ThemeDefaults';

/**
 * EditorPage — The builder workspace for event owners.
 * Route: /editor/:slug
 * Always runs in 'builder' mode. No mode toggling.
 * "Live Preview" opens the public URL (/:slug) in a new tab.
 */
export default function EditorPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { config, setMode, setConfig, activeEventId } = useBuilderStore();
  const { user, isAuthenticated } = useAuthStore();
  
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [eventType, setEventType] = useState('wedding');
  const [error, setError] = useState<string | null>(null);

  // Always force builder mode on this page
  useEffect(() => {
    setMode('builder');
    return () => setMode('live'); // Reset to live when leaving editor
  }, [setMode]);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/api/events/public/${slug}`);
        const eventData = response.data;
        
        // Check ownership — redirect non-owners to the public page
        if (!isAuthenticated || user?.id !== eventData.user_id) {
          navigate(`/${slug}`, { replace: true });
          return;
        }

        setEventType(eventData.event_type || 'wedding');

        // Robust Configuration Healing
        let healedConfig = eventData.config;
        if (!healedConfig || !healedConfig.blocks || healedConfig.blocks.length === 0) {
          // Map event_type to a default theme ID if config is missing or broken
          const themeMapping: Record<string, string> = {
            'wedding': 'royal-indian',
            'birthday': 'aesthetic-birthday',
            'reception': 'sophisticated-reception'
          };
          
          const themeId = healedConfig?.theme?.id || themeMapping[eventData.event_type] || 'royal-indian';
          
          healedConfig = {
            ...THEME_DEFAULTS[themeId],
            title: eventData.title || healedConfig?.title || 'My Invitation',
            slug: eventData.slug || slug
          };
        }

        setConfig(healedConfig, eventData.id);
      } catch (err) {
        console.error('Event not found:', err);
        setError('We couldn\'t find that invitation. Please check the link and try again.');
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchEvent();
  }, [slug, user, isAuthenticated, setConfig, navigate]);

  const handleSave = async () => {
    if (!activeEventId) {
      console.warn('Cannot save: activeEventId is missing');
      return;
    }
    setSaving(true);
    try {
      await api.put(`/api/events/${activeEventId}`, {
        title: config.title || 'My Invitation',
        slug: slug,
        event_type: eventType,
        config: config
      });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save event:', err);
      alert('Failed to save changes. Please check your connection and try again.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <Loading message="Loading editor..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">
        <div className="w-24 h-24 bg-rose-50 rounded-[32px] flex items-center justify-center mb-8 rotate-3 shadow-xl">
          <Eye className="w-12 h-12 text-rose-500 -rotate-3" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-4">Invitation Not Found</h1>
        <p className="text-slate-500 max-w-md mb-10 text-xl font-medium leading-relaxed">{error}</p>
        <button 
          onClick={() => navigate('/dashboard')}
          className="px-10 py-5 bg-slate-900 text-white rounded-[24px] font-black hover:bg-indigo-600 transition-all shadow-2xl"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return (
    <ThemeProvider>
      <div className="flex h-screen overflow-hidden bg-slate-100">
        
        {/* Left Sidebar Editor */}
        <BuilderPanel />

        {/* Main Preview Area */}
        <div className="flex-1 relative flex flex-col h-full overflow-hidden">
          
          {/* Top Sticky Header */}
          <div className="shrink-0 z-40 w-full bg-white/80 backdrop-blur-xl border-b border-slate-200 p-4 px-8 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-6">
              <button 
                onClick={() => navigate('/dashboard')}
                className="p-2 hover:bg-slate-100 rounded-xl transition-colors text-slate-400 hover:text-slate-900"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <div className="flex flex-col">
                 <h1 className="text-sm font-black text-slate-900 uppercase tracking-tight leading-none">{config.title}</h1>
                 <div className="flex items-center gap-2 mt-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest italic opacity-60">/{slug}</span>
                 </div>
              </div>
            </div>

            <div className="flex items-center gap-3">
              {/* Live Preview — opens in new tab */}
              <a
                href={`/${slug}`}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-emerald-50 text-emerald-700 rounded-[18px] font-black text-sm hover:bg-emerald-100 transition-all border border-emerald-200"
              >
                <ExternalLink className="w-4 h-4" />
                Live Preview
              </a>

              <button
                onClick={handleSave}
                disabled={saving}
                className="flex items-center gap-3 px-8 py-3 bg-slate-900 text-white rounded-[18px] font-black text-sm hover:bg-indigo-600 transition-all disabled:opacity-70 shadow-lg"
              >
                {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                Save Changes
              </button>
            </div>
          </div>

          {/* Actual Website Preview — always in builder mode */}
          <div className="flex-1 overflow-y-auto bg-[#FCF9F2] relative scroll-smooth">
            {/* Success Toast */}
            {showSuccess && (
              <div className="fixed top-24 right-8 z-[100] px-6 py-4 bg-emerald-500 text-white rounded-2xl font-black text-sm flex items-center gap-3 shadow-2xl animate-in slide-in-from-right duration-500">
                <CheckCircle className="w-6 h-6" />
                Modifications published!
              </div>
            )}
            
            <div className="max-w-full overflow-x-hidden">
               <EventRenderer />
            </div>
          </div>
        </div>
      </div>
    </ThemeProvider>
  );
}
