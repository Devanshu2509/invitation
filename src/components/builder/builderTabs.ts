export type BuilderTab = 'details' | 'sections' | 'style';

export const BUILDER_TABS: { id: BuilderTab; label: string }[] = [
  { id: 'details', label: 'Details' },
  { id: 'sections', label: 'Sections' },
  { id: 'style', label: 'Style' },
];

/** Scrolls the live preview to a section, so editing and seeing stay together. */
export const scrollPreviewTo = (blockId: string) => {
  document.querySelector(`[data-block-id="${blockId}"]`)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
};
