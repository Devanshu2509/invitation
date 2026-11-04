import { create } from 'zustand';
import type { DynamicEventConfig, Principal } from '../types/schema';
import { THEME_DEFAULTS, DEFAULT_SONG_URL } from '../core/ThemeDefaults';

const initialConfig: DynamicEventConfig = {
  slug: 'new-event',
  title: 'My Wedding',
  global: {
    date: new Date().toISOString(),
    location: '',
    audioUrl: DEFAULT_SONG_URL,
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
      accent: '#E6C27A'
    },
    fonts: {
      heading: '"Playfair Display", serif',
      body: '"Lato", sans-serif',
      accent: '"Great Vibes", cursive'
    }
  },
  principals: [],
  blocks: [
    {
      id: 'blk_intro',
      type: 'intro',
      props: {
        heading: 'Welcome',
        subheading: 'Two Hearts, One Journey'
      }
    }
  ]
};

interface BuilderStore {
  config: DynamicEventConfig;
  mode: 'builder' | 'live';
  activeEventId: string | null;
  selectedBlockId: string | null;
  
  setConfig: (config: DynamicEventConfig, eventId?: string) => void;
  setMode: (mode: 'builder' | 'live') => void;
  setSelectedBlockId: (id: string | null) => void;
  
  updatePrincipal: (id: string, updates: Partial<Principal>) => void;
  updateBlockProps: (blockId: string, newProps: any) => void;
  resetBlockProps: (blockId: string) => void;
  updateGlobalConfig: (newGlobal: any) => void;
  updateThemeConfig: (newTheme: Partial<DynamicEventConfig['theme']>) => void;
  updateThemeColors: (colors: Record<string, string>) => void;
  resetThemeColors: () => void;
  reorderBlocks: (startIndex: number, endIndex: number) => void;
}

export const useBuilderStore = create<BuilderStore>((set) => ({
  config: initialConfig,
  mode: 'live',
  activeEventId: null,
  selectedBlockId: null,
  
  setConfig: (config, eventId) => set({ config, activeEventId: eventId || null }),
  setMode: (mode) => set({ mode }),
  setSelectedBlockId: (id) => set({ selectedBlockId: id }),
  
  updatePrincipal: (id, updates) => set((state) => ({
    config: {
      ...state.config,
      principals: state.config.principals.map((p) => 
        p.id === id ? { ...p, ...updates } : p
      )
    }
  })),

  updateBlockProps: (blockId, newProps) => set((state) => ({
    config: {
      ...state.config,
      blocks: state.config.blocks.map((b) => 
        b.id === blockId ? { ...b, props: { ...b.props, ...newProps } } : b
      )
    }
  })),
  
  resetBlockProps: (blockId) => set((state) => {
    const themeId = state.config.theme.id;
    const defaultTheme = THEME_DEFAULTS[themeId];
    if (!defaultTheme) return state;
    
    const targetBlock = state.config.blocks.find(b => b.id === blockId);
    if (!targetBlock) return state;
    
    // Find the matching block type in defaults
    const defaultBlock = defaultTheme.blocks.find((b: any) => b.type === targetBlock.type);
    if (!defaultBlock) return state;
    
    return {
      config: {
        ...state.config,
        blocks: state.config.blocks.map((b) => 
          b.id === blockId ? { ...b, props: defaultBlock.props } : b
        )
      }
    };
  }),

  updateGlobalConfig: (newGlobal) => set((state) => ({
    config: {
      ...state.config,
      global: { ...state.config.global, ...newGlobal }
    }
  })),

  updateThemeConfig: (newTheme) => set((state) => ({
    config: {
      ...state.config,
      theme: { ...state.config.theme, ...newTheme }
    }
  })),

  updateThemeColors: (colors) => set((state) => ({
    config: {
      ...state.config,
      theme: {
        ...state.config.theme,
        colors: {
          ...state.config.theme.colors,
          ...colors
        }
      }
    }
  })),

  resetThemeColors: () => set((state) => {
    const themeId = state.config.theme.id;
    const defaultTheme = THEME_DEFAULTS[themeId];
    if (!defaultTheme) return state;
    
    return {
      config: {
        ...state.config,
        theme: {
          ...state.config.theme,
          colors: defaultTheme.theme.colors
        }
      }
    };
  }),

  reorderBlocks: (startIndex, endIndex) => set((state) => {
    const blocks = Array.from(state.config.blocks);
    const [removed] = blocks.splice(startIndex, 1);
    blocks.splice(endIndex, 0, removed);
    return { 
      config: { 
        ...state.config, 
        blocks 
      } 
    };
  }),
}));
