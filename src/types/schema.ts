export type BlockType = 'envelope' | 'hero' | 'countdown' | 'events' | 'story' | 'gallery' | 'rsvp' | 'intro' | 'music';

export interface BaseBlock {
  id: string;
  type: BlockType;
  props: Record<string, any>;
  // generic styles that any block can override
  styles?: {
    backgroundColor?: string;
    padding?: string;
    [key: string]: string | undefined;
  };
}

export interface HeroBlock extends BaseBlock {
  type: 'hero';
  props: {
    title: string;
    subtitle?: string;
    date: string;
    venue?: string;
    backgroundImageUrl?: string;
    [key: string]: any;
  };
}

// Add more block types as needed to match the existing theme1/theme2 components
export interface CountdownBlock extends BaseBlock {
  type: 'countdown';
  props: {
    targetDate: string;
    label?: string;
    [key: string]: any;
  };
}

export interface EventsBlock extends BaseBlock {
  type: 'events';
  props: {
    heading?: string;
    items?: Array<{
      id: string;
      title: string;
      date: string;
      time: string;
      venueName: string;
      mapImage?: string;
      googleMapsUrl?: string;
    }>;
    [key: string]: any;
  };
}

export interface IntroBlock extends BaseBlock {
  type: 'intro';
  props: {
    heading?: string;
    subheading?: string;
    [key: string]: any;
  };
}

export interface StoryBlock extends BaseBlock {
  type: 'story';
  props: {
    videoUrl?: string;
    storyText?: string;
    familyMessage?: string;
    [key: string]: any;
  };
}

// We use a union type for all supported blocks
export type BlockConfig = HeroBlock | CountdownBlock | EventsBlock | IntroBlock | StoryBlock | BaseBlock;

export interface Principal {
  id: string;
  role: 'bride' | 'groom' | 'host' | string;
  firstName: string;
  lastName: string;
  image?: string;
  bio?: string;
}

export interface ThemeSettings {
  id: string; // e.g. 'royal-indian'
  colors: {
    primary: string;
    secondary: string;
    background: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    [key: string]: string;
  };
  fonts: {
    heading: string;
    body: string;
    accent: string;
    [key: string]: string;
  };
}

export interface DynamicEventConfig {
  id?: string;
  slug: string; // url slug for the event
  title: string;
  seo?: {
    title: string;
    description: string;
    ogImage?: string;
  };
  theme: ThemeSettings;
  principals: Principal[];
  global: {
    date: string;
    location?: string;
    audioUrl?: string;
    isMusicEnabled?: boolean;
    [key: string]: any;
  };
  blocks: BlockConfig[];
}
