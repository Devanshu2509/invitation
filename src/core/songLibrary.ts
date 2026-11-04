import { DEFAULT_SONG_URL } from './ThemeDefaults';

export interface LibrarySong {
  id: string;
  title: string;
  mood: string;
  url: string;
}

/**
 * Songs offered in the editor's music picker.
 * To add one: put the MP3 in /public/songs and add an entry here.
 * Only add music you have the rights to use on invitations.
 */
export const SONG_LIBRARY: LibrarySong[] = [
  { id: 'aaj-sajeya', title: 'Aaj Sajeya', mood: 'Wedding favourite', url: DEFAULT_SONG_URL },
  { id: 'soft-instrumental-1', title: 'Soft Instrumental I', mood: 'Calm · instrumental', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3' },
  { id: 'soft-instrumental-2', title: 'Soft Instrumental II', mood: 'Light · instrumental', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3' },
  { id: 'evening-instrumental', title: 'Evening Instrumental', mood: 'Upbeat · instrumental', url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3' },
];

export const findLibrarySong = (url?: string) => SONG_LIBRARY.find((song) => song.url === url);
