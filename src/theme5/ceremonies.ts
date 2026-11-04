// Each Indian ceremony has its own mood. A ceremony is recognised from its title,
// so "Haldi", "Gaye Holud" and "Manjal Neerattu" all get the turmeric look.

import type { CeremonyKey } from './skins';

export type CeremonyMotif = 'marigold' | 'henna' | 'music' | 'drum' | 'agni' | 'rings' | 'star' | 'lotus';

export interface CeremonyStyle {
  key: CeremonyKey;
  /** Gradient for the card's header band */
  band: [string, string];
  /** Text colour on the band */
  ink: string;
  motif: CeremonyMotif;
}

const STYLES: { match: RegExp; style: CeremonyStyle }[] = [
  { match: /haldi|pithi|ubtan|gaye holud|holud|manjal|nalangu|vatna|maiyan/, style: { key: 'haldi', band: ['#F7C948', '#E09A10'], ink: '#5C3300', motif: 'marigold' } },
  { match: /mehendi|mehndi|henna/, style: { key: 'mehendi', band: ['#7A9A45', '#3E5A1F'], ink: '#FFF8EC', motif: 'henna' } },
  { match: /sangeet|sangit|garba|dandiya|ladies|jaggo/, style: { key: 'sangeet', band: ['#C43C7C', '#5E1747'], ink: '#FFF8EC', motif: 'music' } },
  { match: /baraat|barat|ghodi|borjatri|mappillai/, style: { key: 'baraat', band: ['#E0702A', '#8A2E0C'], ink: '#FFF8EC', motif: 'drum' } },
  { match: /phera|vivah|vivaah|lagna|mandap|saat|kanyadaan|wedding|shaadi|nikah|anand karaj|biye|bibaho|muhurtham|muhurtam|kalyanam|thirumanam|lavan/, style: { key: 'vivah', band: ['#9B1B22', '#4A0A0B'], ink: '#FFF8EC', motif: 'agni' } },
  { match: /reception|swagat|bou ?bhaat|boubhat|varaverppu/, style: { key: 'reception', band: ['#2A3A63', '#111A33'], ink: '#F3DFA8', motif: 'star' } },
  { match: /engage|ring|sagai|roka|tilak|misri|ashirbad|ashirwad|nichayathartham|kurmai|chunni/, style: { key: 'engagement', band: ['#D0897C', '#8C4A44'], ink: '#FFF8EC', motif: 'rings' } },
  { match: /cocktail|party|after/, style: { key: 'party', band: ['#3B2A5C', '#1A1030'], ink: '#F3DFA8', motif: 'star' } },
];

const DEFAULT_STYLE: CeremonyStyle = { key: 'default', band: ['#8E1A1D', '#4A0A0B'], ink: '#F3DFA8', motif: 'lotus' };

export const ceremonyStyle = (title = ''): CeremonyStyle => {
  const t = title.toLowerCase();
  return STYLES.find(({ match }) => match.test(t))?.style || DEFAULT_STYLE;
};
