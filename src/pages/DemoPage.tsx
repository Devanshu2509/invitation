import React, { useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ThemeProvider } from '../core/ThemeProvider';
import { EventRenderer } from '../core/EventRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { ChevronLeft, Wand2 } from 'lucide-react';

import weddingSong from '../assets/songs/aj sajeya.mp3';

const DEMO_CONFIGS: Record<string, any> = {
  'royal-indian': {
    title: 'Demo: Royal Indian',
    global: {
      date: new Date(Date.now() + 86400000 * 30).toISOString(),
      location: 'Umaid Bhawan Palace, Jodhpur',
      audioUrl: weddingSong,
      isMusicEnabled: true
    },
    theme: {
      id: 'royal-indian',
      colors: {
        primary: '#7B1113',
        secondary: '#D4AF37',
        background: '#FDFBF7',
        textPrimary: '#2C2C2C',
        textSecondary: '#5A5A5A',
        accent: '#E6C27A',
        surface: '#FCF9F2'
      },
      fonts: {
        heading: '"Playfair Display", serif',
        body: '"Lato", sans-serif',
        accent: '"Great Vibes", cursive'
      }
    },
    principals: [
      { id: 'p1', firstName: 'Rajveer', lastName: 'Singh', role: 'groom', bio: 'S/o Mr. & Mrs. Singh', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80' },
      { id: 'p2', firstName: 'Meera', lastName: 'Kapoor', role: 'bride', bio: 'D/o Mr. & Mrs. Kapoor', image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80' }
    ],
    blocks: [
      { id: 'blk_env', type: 'envelope', props: {} },
      { id: 'blk_hero', type: 'hero', props: { subtitle: "Join Us For The Wedding" } },
      { id: 'blk_intro', type: 'intro', props: {} },
      { id: 'blk_countdown', type: 'countdown', props: { heading: "Counting Down to Forever" } },
      { id: 'blk_story', type: 'story', props: { storyText: "Our journey began in a small coffee shop...", familyMessage: "We request your presence on our special day." } },
      { id: 'blk_events', type: 'events', props: { 
        heading: "Wedding Events",
        items: [
          { id: 'e1', title: 'Haldi Ceremony', time: '10:00 AM', venueName: 'Palace Gardens', googleMapsUrl: '#' },
          { id: 'e2', title: 'Main Wedding', time: '07:00 PM', venueName: 'Grand Ballroom', googleMapsUrl: '#' }
        ]
      }},
      { id: 'blk_music', type: 'music', props: {} }
    ]
  },
  'modern-minimal': {
    title: 'Demo: Modern Minimal',
    global: {
      date: new Date(Date.now() + 86400000 * 15).toISOString(),
      location: 'The Glass House, New York',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      isMusicEnabled: true
    },
    theme: {
      id: 'modern-minimal',
      colors: {
        primary: '#020617',
        secondary: '#94A3B8',
        background: '#020617',
        textPrimary: '#F8FAFC',
        textSecondary: '#94A3B8',
        accent: '#38BDF8',
        surface: '#0F172A'
      },
      fonts: {
        heading: '"Inter", sans-serif',
        body: '"Inter", sans-serif',
        accent: '"Inter", sans-serif'
      }
    },
    principals: [
      { id: 'p1', firstName: 'Ethan', lastName: 'Brooks', role: 'groom', bio: 'Groom', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80' },
      { id: 'p2', firstName: 'Sophia', lastName: 'Chen', role: 'bride', bio: 'Bride', image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80' }
    ],
    blocks: [
      { id: 'blk_env', type: 'envelope', props: {} },
      { id: 'blk_hero', type: 'hero', props: { subtitle: "THE RECEPTION" } },
      { id: 'blk_countdown', type: 'countdown', props: { heading: "THE CELEBRATION BEGINS IN" } },
      { id: 'blk_gallery', type: 'gallery', props: { 
        images: [
          "https://picsum.photos/600/800?random=1",
          "https://picsum.photos/800/600?random=2",
          "https://picsum.photos/600/800?random=3"
        ]
      }},
      { id: 'blk_events', type: 'events', props: { 
        heading: "Order of Events",
        items: [
          { id: 'e1', title: 'Cocktail Hour', time: '06:00 PM', venueName: 'The Sky Deck', googleMapsUrl: '#' },
          { id: 'e2', title: 'Dinner & Dance', time: '08:00 PM', venueName: 'Grand Hall', googleMapsUrl: '#' }
        ]
      }},
      { id: 'blk_music', type: 'music', props: {} }
    ]
  }
};

export default function DemoPage() {
  const { themeId } = useParams();
  const navigate = useNavigate();
  const { setConfig, setMode } = useBuilderStore();

  useEffect(() => {
    const config = DEMO_CONFIGS[themeId || 'royal-indian'];
    if (config) {
      setConfig(config);
      setMode('live'); // Show as a public preview
    } else {
      navigate('/dashboard');
    }
  }, [themeId, setConfig, setMode, navigate]);

  return (
    <ThemeProvider>
      <div className="relative">
        {/* Floating Demo Badge */}
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100]">
          <div className="bg-white/90 backdrop-blur-xl border border-slate-200 px-6 py-3 rounded-full flex items-center gap-4 shadow-2xl">
            <div className="flex items-center gap-2">
              <Wand2 className="w-5 h-5 text-indigo-600" />
              <span className="text-slate-900 font-bold">Theme Preview</span>
            </div>
            <div className="w-[1px] h-4 bg-slate-200"></div>
            <button 
              onClick={() => navigate('/dashboard')}
              className="text-slate-500 hover:text-slate-900 font-bold flex items-center gap-2 transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Dashboard
            </button>
          </div>
        </div>

        <EventRenderer />
      </div>
    </ThemeProvider>
  );
}
