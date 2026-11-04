// Served from /public so the URL saved in an event's config never changes between builds
export const DEFAULT_SONG_URL = '/songs/aj-sajeya.mp3';

// Older events saved a Vite asset path (e.g. /src/assets/songs/aj sajeya.mp3 or /assets/aj sajeya-<hash>.mp3)
export const resolveAudioUrl = (url?: string) =>
  url && /\/aj(%20| )sajeya[^/]*\.mp3$/i.test(url) ? DEFAULT_SONG_URL : url;

// Regional weddings share the Shahi Darbar sections (theme5) with their own colours, fonts and sample content
interface RegionalWedding {
  id: string;
  colors: { primary: string; secondary: string; background: string; accent: string };
  fonts: { heading: string; body: string; accent: string };
  /** First name, last name, parents line */
  groom: [string, string, string];
  bride: [string, string, string];
  heading: string;
  story: string;
  family: string;
  ceremonies: { title: string; time: string; venueName: string; date: string; dressCode: string }[];
  deadline: string;
  date: string;
  location: string;
}

const regionalWedding = (w: RegionalWedding) => ({
  theme: {
    id: w.id,
    colors: { ...w.colors, textPrimary: '#2C2C2C', textSecondary: '#5A5A5A', surface: w.colors.background },
    fonts: w.fonts,
  },
  principals: [
    { id: 'p1', firstName: w.groom[0], lastName: w.groom[1], role: 'groom', bio: w.groom[2], image: '' },
    { id: 'p2', firstName: w.bride[0], lastName: w.bride[1], role: 'bride', bio: w.bride[2], image: '' },
  ],
  blocks: [
    { id: 'blk_env', type: 'envelope', props: { title: 'The Wedding Invitation', subtitle: 'Kindly Open To See The Magic', envelopeColor: w.colors.primary, iconColor: w.colors.secondary, buttonText: 'Tap to Open' } },
    { id: 'blk_hero', type: 'hero', props: { title: 'Save the Date', subtitle: 'You are cordially invited to celebrate the union of', backgroundImageUrl: '' } },
    { id: 'blk_intro', type: 'intro', props: {} },
    { id: 'blk_countdown', type: 'countdown', props: { heading: 'Counting Down to the Big Day', targetDate: '' } },
    { id: 'blk_story', type: 'story', props: { storyText: w.story, familyMessage: w.family, videoUrl: '' } },
    { id: 'blk_events', type: 'events', props: { heading: w.heading, items: w.ceremonies.map((c, i) => ({ id: `e${i + 1}`, googleMapsUrl: '', ...c })) } },
    { id: 'blk_rsvp', type: 'rsvp', props: { heading: 'Kindly Respond', deadline: w.deadline } },
    { id: 'blk_music', type: 'music', props: {} },
  ],
  global: { date: w.date, location: w.location, audioUrl: DEFAULT_SONG_URL, isMusicEnabled: true },
});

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
      audioUrl: DEFAULT_SONG_URL,
      isMusicEnabled: true
    }
  },
  // Shahi Darbar: the royal court design, built mobile-first; photos are optional
  'royal-darbar': {
    theme: {
      id: 'royal-darbar',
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
        image: "" 
      },
      { 
        id: 'p2', 
        firstName: 'Anjali', 
        lastName: 'Sharma', 
        role: 'bride', 
        bio: 'D/o Mr. S.K. Sharma & Mrs. Anita Sharma', 
        image: "" 
      }
    ],
    blocks: [
      { 
        id: 'blk_env', 
        type: 'envelope', 
        props: {
          title: "The Wedding Invitation",
          subtitle: "Kindly Open To See The Magic",
          envelopeColor: "#7B1113",
          iconColor: "#D4AF37",
          buttonText: "Tap to Open"
        } 
      },
      { 
        id: 'blk_hero', 
        type: 'hero', 
        props: { 
          title: "Save the Date",
          subtitle: "You are cordially invited to celebrate the union of",
          // Optional: the cover is a designed royal page without a photo
          backgroundImageUrl: ""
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
            { id: 'e1', title: 'Haldi', time: '10:00 AM', venueName: 'The Courtyard, Royal Hall', googleMapsUrl: '', date: 'Fri, 23 Oct 2026', dressCode: 'Shades of yellow' },
            { id: 'e2', title: 'Mehendi & Sangeet', time: '06:00 PM', venueName: 'Palace Gardens', googleMapsUrl: '', date: 'Fri, 23 Oct 2026', dressCode: 'Greens and festive colours' },
            { id: 'e3', title: 'Baraat & Pheras', time: '07:00 PM', venueName: 'The Royal Mandap', googleMapsUrl: '', date: 'Sat, 24 Oct 2026', dressCode: 'Indian formal' }
          ]
        }
      },
      {
        id: 'blk_rsvp',
        type: 'rsvp',
        props: {
          heading: "Kindly Respond",
          deadline: "Kindly respond by 10 October 2026"
        }
      },
      { id: 'blk_music', type: 'music', props: {} }
    ],
    global: {
      date: '2026-10-24T19:00:00',
      location: 'Udaipur, Rajasthan',
      audioUrl: DEFAULT_SONG_URL,
      isMusicEnabled: true
    }
  },
  'south-mangalam': regionalWedding({
    id: 'south-mangalam',
    colors: { primary: '#0F4D3A', secondary: '#D4AF37', background: '#FBF7EC', accent: '#C2410C' },
    fonts: { heading: '"Marcellus", serif', body: '"Lato", sans-serif', accent: '"Pinyon Script", cursive' },
    groom: ['Karthik', 'Raman', 'S/o Mr. V. Raman & Mrs. Lakshmi Raman'],
    bride: ['Meenakshi', 'Iyer', 'D/o Mr. S. Iyer & Mrs. Kamala Iyer'],
    heading: 'Muhurtham & Celebrations',
    story: 'Two families, one temple town and a lifetime of filter-coffee conversations. With the blessings of our elders, we begin a new journey together.',
    family: 'With the blessings of Lord Ganesha and our elders, we request your gracious presence at the auspicious wedding of our children.',
    ceremonies: [
      { title: 'Nichayathartham', time: '06:00 PM', venueName: 'Sri Kalyana Mandapam', date: 'Wed, 18 Nov 2026', dressCode: 'Silk sarees and veshtis' },
      { title: 'Manjal Neerattu', time: '09:00 AM', venueName: 'Family Home, Mylapore', date: 'Thu, 19 Nov 2026', dressCode: 'Shades of yellow' },
      { title: 'Muhurtham', time: '07:30 AM', venueName: 'Sri Kalyana Mandapam', date: 'Fri, 20 Nov 2026', dressCode: 'Kanjeevaram and traditional whites' },
      { title: 'Reception', time: '07:00 PM', venueName: 'The Grand Hall', date: 'Fri, 20 Nov 2026', dressCode: 'Festive formal' },
    ],
    deadline: 'Kindly respond by 5 November 2026',
    date: '2026-11-20T07:30:00',
    location: 'Chennai, Tamil Nadu',
  }),
  'bengali-bibaho': regionalWedding({
    id: 'bengali-bibaho',
    colors: { primary: '#B3121A', secondary: '#E8C468', background: '#FFFBF3', accent: '#F4E3C1' },
    fonts: { heading: '"Cormorant Garamond", serif', body: '"Lato", sans-serif', accent: '"Great Vibes", cursive' },
    groom: ['Arnab', 'Chatterjee', 'S/o Mr. Subrata Chatterjee & Mrs. Mitali Chatterjee'],
    bride: ['Ishita', 'Banerjee', 'D/o Mr. Tapan Banerjee & Mrs. Rupa Banerjee'],
    heading: 'Biyer Anushthan',
    story: 'From adda over phuchka on Park Street to a promise for a lifetime. With shankh, ulu and a whole lot of love, we invite you to celebrate with us.',
    family: 'With the blessings of Prajapati and our elders, we cordially invite you and your family to grace the wedding of our children.',
    ceremonies: [
      { title: 'Aashirbad', time: '11:00 AM', venueName: 'Family Home, Ballygunge', date: 'Sat, 5 Dec 2026', dressCode: 'Traditional Bengali' },
      { title: 'Gaye Holud', time: '08:00 AM', venueName: 'Family Home, Ballygunge', date: 'Mon, 7 Dec 2026', dressCode: 'Yellow and white' },
      { title: 'Biye', time: '08:30 PM', venueName: 'Banedi Bari, North Kolkata', date: 'Mon, 7 Dec 2026', dressCode: 'Red, white and gold' },
      { title: 'Bou Bhaat', time: '07:30 PM', venueName: 'The Tollygunge Club', date: 'Wed, 9 Dec 2026', dressCode: 'Festive formal' },
    ],
    deadline: 'Kindly respond by 25 November 2026',
    date: '2026-12-07T20:30:00',
    location: 'Kolkata, West Bengal',
  }),
  'punjabi-phulkari': regionalWedding({
    id: 'punjabi-phulkari',
    colors: { primary: '#A3195B', secondary: '#F2A900', background: '#FFF9F0', accent: '#FF7A3D' },
    fonts: { heading: '"Yeseva One", serif', body: '"Lato", sans-serif', accent: '"Great Vibes", cursive' },
    groom: ['Harman', 'Gill', 'S/o S. Jaswinder Singh Gill & Sdn. Manpreet Kaur'],
    bride: ['Simran', 'Sandhu', 'D/o S. Gurdeep Singh Sandhu & Sdn. Harleen Kaur'],
    heading: 'Viah Diyan Rasmaan',
    story: 'One bhangra at a cousin’s wedding turned into a lifetime of laughter. Now it’s our turn, and the dhol is already warming up.',
    family: 'With the grace of Waheguru and the blessings of our elders, we request the honour of your presence at the wedding of our children.',
    ceremonies: [
      { title: 'Kurmai', time: '06:00 PM', venueName: 'Gill Farmhouse', date: 'Thu, 11 Feb 2027', dressCode: 'Pastels' },
      { title: 'Vatna & Mehendi', time: '11:00 AM', venueName: 'Gill Farmhouse', date: 'Fri, 12 Feb 2027', dressCode: 'Yellow and green' },
      { title: 'Jaggo', time: '09:00 PM', venueName: 'Gill Farmhouse', date: 'Fri, 12 Feb 2027', dressCode: 'Bright phulkari colours' },
      { title: 'Anand Karaj', time: '10:00 AM', venueName: 'Gurudwara Sahib, Model Town', date: 'Sat, 13 Feb 2027', dressCode: 'Heads covered, Indian formal' },
      { title: 'Reception', time: '07:30 PM', venueName: 'The Royal Banquet', date: 'Sat, 13 Feb 2027', dressCode: 'Festive formal' },
    ],
    deadline: 'Kindly respond by 30 January 2027',
    date: '2027-02-13T10:00:00',
    location: 'Ludhiana, Punjab',
  }),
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

// Default theme for each event type, used when an event has no usable config
export const EVENT_TYPE_THEMES: Record<string, string> = {
  wedding: 'royal-indian',
  birthday: 'aesthetic-birthday',
  reception: 'sophisticated-reception',
};

/**
 * Returns a renderable config for an event from the API, rebuilding it from the
 * theme defaults if it is missing or has no blocks.
 */
export const healEventConfig = (eventData: any, fallbackSlug?: string) => {
  const config = eventData.config;
  if (config && config.blocks && config.blocks.length > 0) return config;

  const requestedTheme = config?.theme?.id || EVENT_TYPE_THEMES[eventData.event_type];
  const themeId = THEME_DEFAULTS[requestedTheme] ? requestedTheme : 'royal-indian';
  return {
    ...THEME_DEFAULTS[themeId],
    title: eventData.title || config?.title || 'My Invitation',
    slug: eventData.slug || fallbackSlug,
  };
};
