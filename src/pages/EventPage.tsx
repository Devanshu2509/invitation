import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ThemeProvider } from '../core/ThemeProvider';
import { EventRenderer } from '../core/EventRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { useAuthStore } from '../store/useAuthStore';
import { Globe, Edit3 } from 'lucide-react';
import api from '../services/api';
import { Loading } from '../components/ui/Loading';
import { THEME_DEFAULTS } from '../core/ThemeDefaults';

/**
 * EventPage — The public-facing live invitation.
 * Route: /:slug
 * Always runs in 'live' mode. Guests see this page.
 * If the owner visits, a small "Edit" FAB appears to open the editor.
 */
export default function EventPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { setMode, setConfig } = useBuilderStore();
  const { user, isAuthenticated } = useAuthStore();
  
  const [loading, setLoading] = useState(true);
  const [isOwner, setIsOwner] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Always force live mode on this page
  useEffect(() => {
    setMode('live');
  }, [setMode]);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/api/events/public/${slug}`);
        const eventData = response.data;

        if (isAuthenticated && user?.id === eventData.user_id) {
          setIsOwner(true);
        }

        // Robust Configuration Healing
        let healedConfig = eventData.config;
        if (!healedConfig || !healedConfig.blocks || healedConfig.blocks.length === 0) {
          const themeId = healedConfig?.theme?.id || (eventData.event_type === 'reception' ? 'modern-minimal' : 'royal-indian');
          healedConfig = {
            ...THEME_DEFAULTS[themeId],
            title: eventData.title || healedConfig?.title || 'Our Wedding',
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
  }, [slug, user, isAuthenticated, setConfig]);

  if (loading) {
    return <Loading message="Entering the experience..." />;
  }

  if (error) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 px-6 text-center">
        <div className="w-24 h-24 bg-rose-50 rounded-[32px] flex items-center justify-center mb-8 rotate-3 shadow-xl">
          <Globe className="w-12 h-12 text-rose-500 -rotate-3" />
        </div>
        <h1 className="text-3xl font-black text-slate-900 mb-4">Invitation Not Found</h1>
        <p className="text-slate-500 max-w-md mb-10 text-xl font-medium leading-relaxed">{error}</p>
        <button 
          onClick={() => navigate('/')}
          className="px-10 py-5 bg-slate-900 text-white rounded-[24px] font-black hover:bg-indigo-600 transition-all shadow-2xl"
        >
          Go Home
        </button>
      </div>
    );
  }

  return (
    <ThemeProvider>
      {/* Pure live invitation — no builder chrome */}
      <EventRenderer />

      {/* Floating "Edit" button — only visible to the owner */}
      {isOwner && (
        <button
          onClick={() => navigate(`/editor/${slug}`)}
          className="fixed bottom-6 right-6 z-[100] flex items-center gap-2 px-5 py-3 bg-indigo-600 text-white rounded-full font-bold text-sm shadow-2xl hover:bg-indigo-700 hover:scale-105 transition-all duration-300 group"
          title="Open Editor"
        >
          <Edit3 className="w-4 h-4" />
          <span className="max-w-0 overflow-hidden group-hover:max-w-[100px] transition-all duration-300 whitespace-nowrap">
            Edit
          </span>
        </button>
      )}
    </ThemeProvider>
  );
}
