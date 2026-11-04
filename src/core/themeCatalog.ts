// Display information for the invitation themes in BlockRegistry / THEME_DEFAULTS
export interface ThemeCatalogEntry {
  id: string;
  name: string;
  category: 'wedding' | 'birthday' | 'reception';
  mood: string;
  description: string;
}

export const THEME_CATALOG: ThemeCatalogEntry[] = [
  {
    id: 'royal-indian',
    name: 'Royal Indian',
    category: 'wedding',
    mood: 'Traditional',
    description: 'A blush envelope sealed in wax, a Ganesh vandana and photo-led pages in red and temple gold.',
  },
  {
    id: 'royal-darbar',
    name: 'Shahi Darbar',
    category: 'wedding',
    mood: 'Regal',
    description: 'A maroon velvet envelope, jharokha arches and gold script. Made for phones, and beautiful even without photos.',
  },
  {
    id: 'south-mangalam',
    name: 'Mangalam',
    category: 'wedding',
    mood: 'South Indian',
    description: 'Temple green and gold, a brass kuthu vilakku, kolam patterns and Tamil script for a muhurtham morning.',
  },
  {
    id: 'bengali-bibaho',
    name: 'Shubho Bibaho',
    category: 'wedding',
    mood: 'Bengali',
    description: 'Alta red on ivory, the shankha, alpana swirls and Bangla script, from gaye holud to bou bhaat.',
  },
  {
    id: 'punjabi-phulkari',
    name: 'Phulkari',
    category: 'wedding',
    mood: 'Punjabi',
    description: 'Magenta and marigold embroidery, Gurmukhi script and a bright phulkari motif, from jaggo to anand karaj.',
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimal',
    category: 'wedding',
    mood: 'Contemporary',
    description: 'Midnight blue and soft light, quiet typography and cinematic transitions for an understated wedding.',
  },
  {
    id: 'sophisticated-reception',
    name: 'Sophisticated Reception',
    category: 'reception',
    mood: 'Evening',
    description: 'Champagne and ink tones with fine detailing, made for receptions, sangeets and grand evenings.',
  },
  {
    id: 'aesthetic-birthday',
    name: 'Aesthetic Birthday',
    category: 'birthday',
    mood: 'Celebration',
    description: 'Soft blossoms and earthy pastels for milestone birthdays and intimate celebrations.',
  },
];

export const OCCASIONS = [
  { id: 'wedding', label: 'Wedding', deva: 'विवाह', description: 'Vivah ceremonies, from haldi to pheras' },
  { id: 'reception', label: 'Reception', deva: 'स्वागत समारोह', description: 'Receptions, sangeets and grand evenings' },
  { id: 'birthday', label: 'Birthday', deva: 'जन्मोत्सव', description: 'Milestone birthdays and family gatherings' },
] as const;
