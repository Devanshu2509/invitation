import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ArrowRight, Check, Loader2, X } from 'lucide-react';
import { sanitizeSlug, getSlugError, slugify, suggestSlugs } from '../../../core/slug';
import api from '../../../services/api';

// 'unknown' when the check itself failed (e.g. offline); creating still reports a clash
type Availability = 'available' | 'taken' | 'unknown';
import { THEME_CATALOG, OCCASIONS } from '../../../core/themeCatalog';
import { ArchFrame } from '../../ui/Ornaments';
import { ThemePreview } from '../../ui/ThemePreview';

interface CreationWizardProps {
  onCancel: () => void;
  onCreate: (data: { title: string; slug: string; category: string; theme: any }) => Promise<void>;
  initialStep?: number;
  initialThemeId?: string;
}

const STEP_COPY: Record<number, { eyebrow: string; title: string; text: string }> = {
  1: { eyebrow: 'Step I of III', title: 'What are we celebrating?', text: 'Tell us the occasion and we will suggest designs made for it.' },
  2: { eyebrow: 'Step II of III', title: 'Choose a design', text: 'Every design can be previewed in full before you decide.' },
  3: { eyebrow: 'Step III of III', title: 'Name your invitation', text: 'Give it a title and the web address your guests will open.' },
};

export default function CreationWizard({ onCancel, onCreate, initialStep = 1, initialThemeId }: CreationWizardProps) {
  const [step, setStep] = useState(initialStep);
  const [selectedCategory, setSelectedCategory] = useState<string>(() => {
    if (initialThemeId) {
      const theme = THEME_CATALOG.find(t => t.id === initialThemeId);
      return theme ? theme.category : 'wedding';
    }
    return 'wedding';
  });
  const [selectedThemeId, setSelectedThemeId] = useState(initialThemeId || 'royal-indian');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [creating, setCreating] = useState(false);

  // Once the user types their own web address, the title stops overwriting it
  const [slugEdited, setSlugEdited] = useState(false);
  const [availability, setAvailability] = useState<Partial<Record<string, Availability>>>({});
  const checkedSlugs = useRef(new Set<string>());

  const filteredThemes = THEME_CATALOG.filter(t => t.category === selectedCategory);
  const selectedTheme = THEME_CATALOG.find(t => t.id === selectedThemeId);
  const slugError = getSlugError(slug);
  const copy = STEP_COPY[step];

  const suggestions = useMemo(() => suggestSlugs(title, selectedCategory), [title, selectedCategory]);
  const visibleSuggestions = suggestions.filter((s) => s !== slug && availability[s] !== 'taken');
  const slugStatus: Availability | 'checking' | null = !slug || slugError ? null : availability[slug] || 'checking';

  const handleTitleChange = (value: string) => {
    setTitle(value);
    if (!slugEdited) setSlug(slugify(value));
  };

  const handleSlugChange = (value: string) => {
    const next = sanitizeSlug(value);
    setSlug(next);
    // Clearing the field hands it back to the title
    setSlugEdited(next !== '');
  };

  // Ask the server whether the link and the suggestions are free, a moment after typing stops
  const suggestionsKey = suggestions.join('|');
  useEffect(() => {
    const candidates = [slug, ...suggestionsKey.split('|')]
      .filter((s) => s && !getSlugError(s) && !checkedSlugs.current.has(s));
    if (candidates.length === 0) return;
    const timer = setTimeout(() => {
      candidates.forEach(async (candidate) => {
        checkedSlugs.current.add(candidate);
        let result: Availability;
        try {
          await api.get(`/api/events/public/${candidate}`);
          result = 'taken';
        } catch (err: any) {
          result = err?.response?.status === 404 ? 'available' : 'unknown';
        }
        setAvailability((prev) => ({ ...prev, [candidate]: result }));
      });
    }, 450);
    return () => clearTimeout(timer);
  }, [slug, suggestionsKey]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !slug || slugError || slugStatus === 'taken') return;
    setCreating(true);

    await onCreate({
      title,
      slug,
      category: selectedCategory,
      theme: selectedThemeId
    });
    setCreating(false);
  };

  return (
    <div className="animate-rise">
      {/* Header */}
      <div className="flex items-center justify-between gap-4 pb-6 border-b border-sandal">
        <button onClick={onCancel} className="flex items-center gap-2 text-[0.68rem] tracking-[0.22em] uppercase text-ink-soft hover:text-maroon transition-colors cursor-pointer">
          <ChevronLeft className="w-4 h-4" />
          Back to invitations
        </button>
        <div className="flex items-center gap-2" aria-hidden="true">
          {[1, 2, 3].map((i) => (
            <span key={i} className={`h-px transition-all duration-500 ${step >= i ? 'w-10 bg-maroon' : 'w-6 bg-sandal'}`} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mt-10">
        {/* Instructions */}
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-4">
            <p className="eyebrow">{copy.eyebrow}</p>
            <h1 className="font-display text-4xl sm:text-5xl text-maroon-deep leading-tight mt-3">{copy.title}</h1>
            <p className="text-ink-soft font-light leading-relaxed mt-4">{copy.text}</p>

            {step === 3 && selectedTheme && (
              <div className="hidden lg:block mt-10 w-48">
                <ArchFrame className="aspect-[3/4]">
                  <ThemePreview themeId={selectedTheme.id} title={`${selectedTheme.name} preview`} className="w-full h-full" />
                </ArchFrame>
                <p className="eyebrow !text-[0.6rem] mt-5 text-center">{selectedTheme.name}</p>
              </div>
            )}
          </div>
        </div>

        {/* Step content */}
        <div className="lg:col-span-8 panel p-6 sm:p-10 min-h-[480px] flex flex-col">
          {step === 1 && (
            <div className="grid gap-4">
              {OCCASIONS.map((occasion) => {
                const isActive = selectedCategory === occasion.id;
                return (
                  <button
                    key={occasion.id}
                    onClick={() => {
                      setSelectedCategory(occasion.id);
                      // Set default theme for category
                      const firstTheme = THEME_CATALOG.find(t => t.category === occasion.id);
                      if (firstTheme) setSelectedThemeId(firstTheme.id);
                    }}
                    aria-pressed={isActive}
                    className={`flex items-center gap-4 p-5 rounded-2xl border text-left transition-colors cursor-pointer ${
                      isActive ? 'border-maroon bg-parchment' : 'border-sandal hover:border-gold bg-transparent'
                    }`}
                  >
                    <span className="flex-1 min-w-0">
                      <span className="flex flex-wrap items-baseline gap-x-3">
                        <span className="font-display text-2xl text-ink">{occasion.label}</span>
                        <span className="font-deva text-lg text-gold">{occasion.deva}</span>
                      </span>
                      <span className="block text-sm text-ink-soft font-light mt-1">{occasion.description}</span>
                    </span>
                    <span className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 ${isActive ? 'bg-maroon border-maroon text-ivory' : 'border-sandal'}`}>
                      {isActive && <Check className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-2 gap-3 sm:gap-8">
              {filteredThemes.map((theme) => {
                const isActive = selectedThemeId === theme.id;
                return (
                  <div key={theme.id} className="text-center">
                    <button
                      type="button"
                      onClick={() => setSelectedThemeId(theme.id)}
                      aria-pressed={isActive}
                      className={`block w-full p-2 sm:p-3 rounded-2xl border-2 transition-colors cursor-pointer ${isActive ? 'border-maroon bg-parchment' : 'border-transparent hover:border-sandal'}`}
                    >
                      <div className="px-1.5 pt-1.5 sm:px-2.5 sm:pt-2.5">
                        <ArchFrame className="aspect-[3/4]">
                          <ThemePreview themeId={theme.id} title={`${theme.name} preview`} className="w-full h-full" />
                        </ArchFrame>
                      </div>
                      <span className="flex items-center justify-center gap-1.5 mt-4 font-display text-lg sm:text-2xl leading-tight text-maroon">
                        {isActive && <Check className="w-4 h-4" />}
                        {theme.name}
                      </span>
                    </button>
                    <a href={`/demo/${theme.id}`} target="_blank" rel="noreferrer" className="inline-block mt-2 text-[0.66rem] tracking-[0.22em] uppercase text-ink-soft hover:text-maroon transition-colors">
                      Full preview
                    </a>
                  </div>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <form id="create-invitation" onSubmit={handleSubmit} className="space-y-8">
              <div>
                <label htmlFor="wizard-title" className="field-label">Invitation title</label>
                <input
                  id="wizard-title"
                  type="text"
                  required
                  autoFocus
                  placeholder="e.g. Anjali weds Devanshu"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  className="field !text-lg"
                />
              </div>
              <div>
                <div className="flex items-baseline justify-between gap-3">
                  <label htmlFor="wizard-slug" className="field-label">Web address</label>
                  {slugEdited && slugify(title) && slugify(title) !== slug && (
                    <button
                      type="button"
                      onClick={() => { setSlug(slugify(title)); setSlugEdited(false); }}
                      className="text-[0.66rem] tracking-[0.14em] uppercase text-gold hover:text-maroon cursor-pointer"
                    >
                      Match title
                    </button>
                  )}
                </div>
                <div className={`flex items-stretch rounded-[14px] border bg-[#FFFDF8] focus-within:shadow-[0_0_0_3px_rgb(176_131_43/0.15)] transition-all ${
                  slugStatus === 'taken' || slugError ? 'border-kumkum/50' : slugStatus === 'available' ? 'border-[#2F6B3A]/50' : 'border-sandal focus-within:border-gold'
                }`}>
                  <span className="hidden sm:flex items-center pl-4 pr-1 text-ink-soft/70 text-sm">{window.location.host}/</span>
                  <input
                    id="wizard-slug"
                    type="text"
                    required
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    placeholder="anjali-weds-devanshu"
                    value={slug}
                    onChange={(e) => handleSlugChange(e.target.value)}
                    className="flex-1 min-w-0 py-3.5 px-3 sm:px-1 bg-transparent outline-none text-base sm:text-lg text-ink"
                  />
                  <span className="flex items-center pr-4" aria-hidden="true">
                    {slugStatus === 'checking' && <Loader2 className="w-4 h-4 text-ink-soft animate-spin" />}
                    {slugStatus === 'available' && <Check className="w-4 h-4 text-[#2F6B3A]" />}
                    {slugStatus === 'taken' && <X className="w-4 h-4 text-kumkum" />}
                  </span>
                </div>

                <p className={`mt-3 text-sm ${slugError || slugStatus === 'taken' ? 'text-kumkum' : slugStatus === 'available' ? 'text-[#2F6B3A]' : 'text-ink-soft font-light'}`} aria-live="polite">
                  {slugError
                    ? slugError
                    : slugStatus === 'taken'
                      ? 'This link is already taken. Try one of the suggestions below.'
                      : slugStatus === 'available'
                        ? <>This link is available: <span className="break-all">{window.location.host}/{slug}</span></>
                        : slug
                          ? <>Guests will open <span className="break-all">{window.location.host}/{slug}</span></>
                          : title.trim()
                            // e.g. a title written only in Devanagari has no letters a link can use
                            ? 'Type a web address using English letters and numbers, e.g. anjali-weds-devanshu.'
                            : 'Filled in from your title. You can change it any time before creating.'}
                </p>

                {/* Ready-made alternatives, minus any already taken */}
                {visibleSuggestions.length > 0 && (
                  <div className="mt-5">
                    <p className="text-[0.66rem] tracking-[0.18em] uppercase text-ink-soft mb-2.5">Suggestions</p>
                    <div className="flex flex-wrap gap-2">
                      {visibleSuggestions.map((suggestion) => (
                        <button
                          key={suggestion}
                          type="button"
                          onClick={() => { setSlug(suggestion); setSlugEdited(true); }}
                          className="inline-flex items-center gap-1.5 max-w-full rounded-full border border-sandal bg-[#FFFDF8] px-3.5 py-2 text-sm text-ink hover:border-gold hover:bg-parchment transition-colors cursor-pointer"
                        >
                          <span className="truncate">{suggestion}</span>
                          {availability[suggestion] === 'available' && <Check className="w-3.5 h-3.5 shrink-0 text-[#2F6B3A]" />}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </form>
          )}

          {/* Nav: pinned to the bottom of the screen on phones */}
          <div className="mt-auto sticky bottom-0 -mx-6 px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] bg-[#FFFCF5]/95 backdrop-blur-md border-t border-sandal flex gap-3 sm:static sm:mx-0 sm:px-0 sm:pt-10 sm:pb-0 sm:bg-transparent sm:backdrop-blur-none sm:border-0">
            {step > 1 && (
              <button onClick={() => setStep(step - 1)} className="btn-outline">
                <ChevronLeft className="w-4 h-4" />
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={step === 2 && !selectedThemeId}
                className="btn-royal flex-1"
              >
                Continue
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <button
                type="submit"
                form="create-invitation"
                disabled={creating || !title || !slug || !!slugError || slugStatus === 'taken'}
                className="btn-royal flex-1"
              >
                {creating && <Loader2 className="w-4 h-4 animate-spin" />}
                Create invitation
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
