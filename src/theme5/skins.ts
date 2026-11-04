// Regional skins for the shared royal sections (theme5). Each skin keeps the same layout
// and changes what makes a card feel like home: script, words, emblem and pattern.
// Colours and fonts come from each theme's defaults (THEME_DEFAULTS), so hosts can still change them.

export type CeremonyKey = 'haldi' | 'mehendi' | 'sangeet' | 'baraat' | 'vivah' | 'reception' | 'engagement' | 'party' | 'default';
export type Emblem = 'ganesh' | 'lamp' | 'conch' | 'phulkari';

export interface Skin {
  /** Font for text in the regional script */
  scriptFont: string;
  /** Language of the script text, so screen readers pronounce it correctly */
  lang: string;
  /** Opening blessing at the top of the envelope */
  invocation: string;
  /** "Auspicious wedding": envelope and cover heading */
  kicker: string;
  muhurat: string;
  programme: string;
  blessing: string;
  rsvp: string;
  closing: string;
  /** "Thank you", written in English letters for the RSVP confirmation */
  thanks: string;
  emblem: Emblem;
  /** CSS class with the background pattern (see index.css) */
  pattern: string;
  ceremonyNames: Partial<Record<CeremonyKey, string>>;
}

const DEVANAGARI = '"Tiro Devanagari Hindi", serif';

const SKINS: Record<string, Skin> = {
  'royal-darbar': {
    scriptFont: DEVANAGARI,
    lang: 'hi',
    invocation: '॥ श्री गणेशाय नमः ॥',
    kicker: 'शुभ विवाह',
    muhurat: 'शुभ मुहूर्त',
    programme: 'कार्यक्रम',
    blessing: 'आशीर्वाद',
    rsvp: 'आपकी उपस्थिति',
    closing: 'अतिथि देवो भव',
    thanks: 'Dhanyavaad',
    emblem: 'ganesh',
    pattern: 'royal-jaali',
    ceremonyNames: {
      haldi: 'हल्दी', mehendi: 'मेहंदी', sangeet: 'संगीत', baraat: 'बारात', vivah: 'विवाह',
      reception: 'स्वागत', engagement: 'सगाई', party: 'उत्सव', default: 'कार्यक्रम',
    },
  },
  'south-mangalam': {
    scriptFont: '"Tiro Tamil", serif',
    lang: 'ta',
    invocation: 'ஸ்ரீ விநாயகர் துணை',
    kicker: 'சுப முகூர்த்தம்',
    muhurat: 'சுப முகூர்த்தம்',
    programme: 'நிகழ்ச்சி நிரல்',
    blessing: 'ஆசீர்வாதம்',
    rsvp: 'உங்கள் வருகை',
    closing: 'அன்புடன் அழைக்கிறோம்',
    thanks: 'Nandri',
    emblem: 'lamp',
    pattern: 'pattern-kolam',
    ceremonyNames: {
      haldi: 'மஞ்சள் நீராட்டு', mehendi: 'மெஹந்தி', sangeet: 'சங்கீத்', baraat: 'மாப்பிள்ளை அழைப்பு',
      vivah: 'திருமணம்', reception: 'வரவேற்பு', engagement: 'நிச்சயதார்த்தம்', default: 'நிகழ்ச்சி',
    },
  },
  'bengali-bibaho': {
    scriptFont: '"Tiro Bangla", serif',
    lang: 'bn',
    invocation: 'শ্রী শ্রী প্রজাপতয়ে নমঃ',
    kicker: 'শুভ বিবাহ',
    muhurat: 'শুভ লগ্ন',
    programme: 'অনুষ্ঠানসূচি',
    blessing: 'আশীর্বাদ',
    rsvp: 'আপনার উপস্থিতি',
    closing: 'সাদর আমন্ত্রণ',
    thanks: 'Dhonnobad',
    emblem: 'conch',
    pattern: 'pattern-alpana',
    ceremonyNames: {
      haldi: 'গায়ে হলুদ', mehendi: 'মেহেন্দি', sangeet: 'সঙ্গীত', baraat: 'বরযাত্রী',
      vivah: 'বিবাহ', reception: 'বৌভাত', engagement: 'আশীর্বাদ', default: 'অনুষ্ঠান',
    },
  },
  'punjabi-phulkari': {
    scriptFont: '"Tiro Gurmukhi", serif',
    lang: 'pa',
    invocation: 'ਸ਼ੁਭ ਵਿਆਹ',
    kicker: 'ਸ਼ੁਭ ਵਿਆਹ',
    muhurat: 'ਸ਼ੁਭ ਮਹੂਰਤ',
    programme: 'ਪ੍ਰੋਗਰਾਮ',
    blessing: 'ਅਸੀਸਾਂ',
    rsvp: 'ਤੁਹਾਡੀ ਹਾਜ਼ਰੀ',
    closing: 'ਜੀ ਆਇਆਂ ਨੂੰ',
    thanks: 'Dhanvaad',
    emblem: 'phulkari',
    pattern: 'pattern-phulkari',
    ceremonyNames: {
      haldi: 'ਵਟਣਾ', mehendi: 'ਮਹਿੰਦੀ', sangeet: 'ਸੰਗੀਤ', baraat: 'ਬਰਾਤ',
      vivah: 'ਵਿਆਹ', reception: 'ਰਿਸੈਪਸ਼ਨ', engagement: 'ਕੁੜਮਾਈ', default: 'ਸਮਾਗਮ',
    },
  },
};

export const getSkin = (themeId?: string): Skin => SKINS[themeId || ''] || SKINS['royal-darbar'];

/** Style props for text written in the skin's script. */
export const scriptProps = (skin: Skin) => ({ lang: skin.lang, style: { fontFamily: skin.scriptFont } });
