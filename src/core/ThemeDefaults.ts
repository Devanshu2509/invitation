import defaultSong from '../assets/songs/aj sajeya.mp3';

export const THEME_DEFAULTS: Record<string, any> = {
  'royal-indian': {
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
      { 
        id: 'p1', 
        firstName: 'Devanshu', 
        lastName: 'Verma', 
        role: 'groom', 
        bio: 'S/o Mr. R.K. Verma & Mrs. Sunita Verma', 
        image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80' 
      },
      { 
        id: 'p2', 
        firstName: 'Anjali', 
        lastName: 'Sharma', 
        role: 'bride', 
        bio: 'D/o Mr. S.K. Sharma & Mrs. Anita Sharma', 
        image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?auto=format&fit=crop&w=800&q=80' 
      }
    ],
    blocks: [
      { 
        id: 'blk_env', 
        type: 'envelope', 
        props: {
          title: "The Wedding Invitation",
          subtitle: "Kindly Open To See The Magic",
          envelopeColor: "#D0B4B4",
          iconColor: "#735050",
          buttonText: "Tap to Open"
        } 
      },
      { 
        id: 'blk_hero', 
        type: 'hero', 
        props: { 
          title: "Save the Date",
          subtitle: "You are cordially invited to celebrate the union of",
          backgroundImageUrl: "https://images.unsplash.com/photo-1583939411023-14783179e581?auto=format&fit=crop&w=1920&q=80"
        } 
      },
      { id: 'blk_intro', type: 'intro', props: {} },
      { 
        id: 'blk_countdown', 
        type: 'countdown', 
        props: { 
          heading: "Counting Down to the Big Day",
          targetDate: "" // Will fallback to global.date
        } 
      },
      { 
        id: 'blk_story', 
        type: 'story', 
        props: { 
          storyText: "Our love story began with a simple hello, and now we are ready to say 'I Do'. It has been a journey of shared dreams, laughter, and endless support.", 
          familyMessage: "With the divine grace of the Almighty and the blessings of our elders, we request the honor of your presence to witness our union.",
          videoUrl: ""
        } 
      },
      { 
        id: 'blk_events', 
        type: 'events', 
        props: { 
          heading: "Wedding Itinerary",
          items: [
            { id: 'e1', title: 'Ring Ceremony', time: '11:00 AM', venueName: 'The Royal Hall', googleMapsUrl: '#', date: 'Oct 24, 2026' },
            { id: 'e2', title: 'Wedding Ceremony', time: '07:00 PM', venueName: 'Palace Gardens', googleMapsUrl: '#', date: 'Oct 24, 2026' }
          ]
        }
      },
      { id: 'blk_music', type: 'music', props: {} }
    ],
    global: {
      date: '2026-10-24T19:00:00',
      location: 'Udaipur, Rajasthan',
      audioUrl: defaultSong,
      isMusicEnabled: true
    }
  },
  'modern-minimal': {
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
      { 
        id: 'p1', 
        firstName: 'Arjun', 
        lastName: 'Mehta', 
        role: 'groom', 
        bio: 'S/o The Mehtas', 
        image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80' 
      },
      { 
        id: 'p2', 
        firstName: 'Sanya', 
        lastName: 'Malhotra', 
        role: 'bride', 
        bio: 'D/o The Malhotras', 
        image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=800&q=80' 
      }
    ],
    blocks: [
      { 
        id: 'blk_env', 
        type: 'envelope', 
        props: { 
          title: "The Reception",
          subtitle: "Digital Invite Inside" 
        } 
      },
      { 
        id: 'blk_hero', 
        type: 'hero', 
        props: { 
          title: "The Celebration",
          subtitle: "JOIN US FOR THE RECEPTION OF",
          backgroundImageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1920&q=80"
        } 
      },
      { 
        id: 'blk_countdown', 
        type: 'countdown', 
        props: { 
          heading: "THE CELEBRATION BEGINS IN",
          targetDate: ""
        } 
      },
      { 
        id: 'blk_gallery', 
        type: 'gallery', 
        props: { 
          images: [
            "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80",
            "https://images.unsplash.com/photo-1519225495810-7517c5a02e7e?auto=format&fit=crop&w=800&q=80"
          ]
        }
      },
      { 
        id: 'blk_events', 
        type: 'events', 
        props: { 
          heading: "Evening Schedule",
          items: [
            { id: 'e1', title: 'Cocktail Hour', time: '06:30 PM', venueName: 'The Terrace', googleMapsUrl: '#', date: 'Nov 15, 2026' },
            { id: 'e2', title: 'Grand Entry & Dinner', time: '08:30 PM', venueName: 'Crystal Ballroom', googleMapsUrl: '#', date: 'Nov 15, 2026' }
          ]
        }
      },
      { id: 'blk_music', type: 'music', props: {} }
    ],
    global: {
      date: '2026-11-15T18:30:00',
      location: 'The Ritz-Carlton, Goa',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      isMusicEnabled: true
    }
  },
  'sophisticated-reception': {
    theme: {
      id: 'sophisticated-reception',
      colors: {
        primary: '#1E293B',    // Deep Slate/Midnight
        secondary: '#C5A059',  // Muted Champagne Gold
        background: '#F8FAFC', // Crisp White
        textPrimary: '#0F172A',
        textSecondary: '#64748B',
        accent: '#C5A059',
        surface: '#FFFFFF'
      },
      fonts: {
        heading: '"Playfair Display", serif',
        body: '"Inter", sans-serif',
        accent: '"Playfair Display", serif'
      }
    },
    principals: [],
    blocks: [
      { id: 'blk_env', type: 'envelope', props: { title: "Exclusive Invitation", subtitle: "Tap to Reveal the Evening" } },
      { id: 'blk_hero', type: 'hero', props: { title: "The Reception", subtitle: "A NIGHT OF CELEBRATION" } },
      { id: 'blk_story', type: 'story', props: { storyText: "We are delighted to invite you to an evening of elegance and joy as we celebrate our union." } },
      { id: 'blk_countdown', type: 'countdown', props: { heading: "The Celebration Begins In" } },
      { id: 'blk_gallery', type: 'gallery', props: {} },
      { id: 'blk_events', type: 'events', props: { heading: "Evening Schedule", items: [{ id: 'e1', title: 'Arrival & Cocktails', time: '07:00 PM', venueName: 'The Foyer', date: 'Oct 25, 2026' }, { id: 'e2', title: 'Dinner & Dance', time: '08:30 PM', venueName: 'The Grand Ballroom', date: 'Oct 25, 2026' }] } },
      { id: 'blk_music', type: 'music', props: {} }
    ],
    global: {
      date: '2026-10-25T19:00:00',
      location: 'The Grand Ballroom',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
      isMusicEnabled: true
    }
  },
  'aesthetic-birthday': {
    theme: {
      id: 'aesthetic-birthday',
      colors: {
        primary: '#be185d',    // Deep Rose
        secondary: '#fbcfe8',  // Soft Blush
        background: '#fff1f2', // Mist Rose
        textPrimary: '#831843',
        textSecondary: '#be185d',
        accent: '#f472b6',
        surface: '#FFFFFF'
      },
      fonts: {
        heading: '"Playfair Display", serif',
        body: '"Inter", sans-serif',
        accent: '"Playfair Display", serif'
      }
    },
    principals: [],
    blocks: [
      { id: 'blk_env', type: 'envelope', props: { title: "A Birthday Surprise", subtitle: "Tap to Celebrate" } },
      { id: 'blk_hero', type: 'hero', props: { title: "Twenty Five", subtitle: "CELEBRATING A MILESTONE", name: "ADITI" } },
      { id: 'blk_story', type: 'story', props: {} },
      { id: 'blk_countdown', type: 'countdown', props: { heading: "The Big Day Is Coming" } },
      { id: 'blk_gallery', type: 'gallery', props: {} },
      { id: 'blk_events', type: 'events', props: { heading: "The Party Plan", items: [{ id: 'e1', title: 'Garden Soirée', time: '06:00 PM', venueName: 'The Secret Garden', date: 'Aug 12, 2026' }, { id: 'e2', title: 'Cake & Celebration', time: '08:00 PM', venueName: 'The Main Lounge', date: 'Aug 12, 2026' }] } },
      { id: 'blk_music', type: 'music', props: {} }
    ],
    global: {
      date: '2026-08-12T18:00:00',
      location: 'The Garden House',
      audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
      isMusicEnabled: true
    }
  }
};
