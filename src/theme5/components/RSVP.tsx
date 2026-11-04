import { useState } from 'react';
import api from '../../services/api';
import { RoyalDivider } from './RoyalOrnaments';
import { getCouple } from '../royalUtils';
import { getSkin, scriptProps } from '../skins';

type Food = 'veg' | 'jain' | 'non-veg' | 'vegan';

const FOOD_OPTIONS: { id: Food; label: string }[] = [
  { id: 'veg', label: 'Vegetarian' },
  { id: 'jain', label: 'Jain' },
  { id: 'non-veg', label: 'Non-veg' },
  { id: 'vegan', label: 'Vegan' },
];

const repliedKey = (slug: string) => `aamantran-rsvp-${slug}`;

const readReplied = (slug?: string) => {
  if (!slug) return null;
  try {
    return localStorage.getItem(repliedKey(slug));
  } catch {
    return null;
  }
};

const inputClass =
  'w-full min-h-12 rounded-xl border border-[var(--theme-secondary)]/40 bg-white/80 px-4 py-3 text-base text-[var(--theme-text-primary)] font-brand-body outline-none focus:border-[var(--theme-secondary)] focus:ring-4 focus:ring-[var(--theme-secondary)]/15 placeholder:text-[var(--theme-text-secondary)]/50';
const labelClass = 'block mb-2 text-[10px] tracking-[0.25em] uppercase text-[var(--theme-text-secondary)] font-brand-body';

export default function RSVP({ config = {}, props = {}, mode }: any) {
  const slug: string | undefined = config.slug;
  const isBuilder = mode === 'builder';
  // The demo pages have no saved invitation behind them, so replies there aren't stored
  const isPreview = !slug;
  const { bride, groom } = getCouple(config);
  const skin = getSkin(config?.theme?.id);
  const ceremonies: string[] = (config.blocks || [])
    .filter((b: any) => b.type === 'events')
    .flatMap((b: any) => (b.props?.items || []).map((item: any) => item.title))
    .filter(Boolean);

  // A personal link already knows who is replying
  const [name, setName] = useState<string>(config.guestName || '');
  const [attending, setAttending] = useState<boolean | null>(null);
  const [guests, setGuests] = useState(1);
  const [chosen, setChosen] = useState<string[]>(() => ceremonies);
  const [food, setFood] = useState<Food | null>(null);
  const [needsStay, setNeedsStay] = useState(false);
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [website, setWebsite] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [sentAs, setSentAs] = useState<string | null>(() => readReplied(slug));

  const toggleCeremony = (title: string) =>
    setChosen((list) => (list.includes(title) ? list.filter((t) => t !== title) : [...list, title]));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (isBuilder) return;
    if (!name.trim()) return setError('Please tell us your name.');
    if (attending === null) return setError('Please let us know if you can attend.');
    setError(null);
    setSending(true);
    try {
      if (!isPreview) {
        await api.post(`/api/events/public/${slug}/rsvp`, {
          name: name.trim(),
          phone: phone.trim() || null,
          attending,
          guests: attending ? guests : 0,
          ceremonies: attending ? chosen : [],
          food: attending ? food : null,
          needs_stay: attending && needsStay,
          message: message.trim() || null,
          website,
        });
        try { localStorage.setItem(repliedKey(slug), name.trim()); } catch { /* private mode: nothing to remember */ }
      }
      setSentAs(name.trim());
    } catch (err: any) {
      setError(err?.response?.data?.detail?.[0]?.msg || err?.response?.data?.detail || 'We could not send your reply. Please try again.');
    } finally {
      setSending(false);
    }
  };

  return (
    <section className="royal-paper relative overflow-hidden py-20 md:py-28">
      <div className="max-w-xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p {...scriptProps(skin)} className="text-[var(--theme-secondary)] text-lg">{skin.rsvp}</p>
          <h2 className="mt-2 font-brand-heading italic text-[var(--theme-primary)] text-[clamp(2rem,8vw,3.25rem)] leading-tight">
            {props.heading || 'Kindly Respond'}
          </h2>
          <RoyalDivider className="mt-5" />
          {props.deadline && <p className="mt-5 text-sm text-[var(--theme-text-secondary)] font-brand-heading italic">{props.deadline}</p>}
        </div>

        {sentAs ? (
          <div className="mt-10 text-center rounded-3xl royal-night text-[#FFF8EC] px-6 py-12" role="status">
            <p className="font-brand-accent text-[var(--theme-secondary)] text-5xl">{skin.thanks}</p>
            <p className="mt-4 font-brand-heading text-xl">Thank you, {sentAs}.</p>
            <p className="mt-2 text-sm text-[#FFF8EC]/75 font-brand-body leading-relaxed">
              {bride.firstName} &amp; {groom.firstName} have received your reply.
              {isPreview && ' (This is a preview, so nothing was saved.)'}
            </p>
            <button
              type="button"
              onClick={() => { setSentAs(null); setName(''); setAttending(null); }}
              className="mt-8 text-xs tracking-[0.2em] uppercase text-[var(--theme-secondary)] underline underline-offset-4 font-brand-body cursor-pointer"
            >
              Reply for someone else
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="mt-10 space-y-7" noValidate>
            {/* Hidden from people; bots that fill it in are ignored */}
            <input type="text" name="website" value={website} onChange={(e) => setWebsite(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" />

            <div>
              <label htmlFor="rsvp-name" className={labelClass}>Your name, or your family's</label>
              <input id="rsvp-name" type="text" autoComplete="name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. The Sharma family" className={inputClass} />
            </div>

            <fieldset>
              <legend className={labelClass}>Will you join us?</legend>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: true, title: 'Joyfully accept', hint: 'We will be there' },
                  { value: false, title: 'Regretfully decline', hint: 'With our blessings' },
                ].map((option) => {
                  const active = attending === option.value;
                  return (
                    <button
                      key={option.title}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setAttending(option.value)}
                      className={`rounded-2xl border-2 px-3 py-4 text-center transition-colors cursor-pointer ${
                        active
                          ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)] text-[#FFF8EC]'
                          : 'border-[var(--theme-secondary)]/40 bg-white/70 text-[var(--theme-primary)] hover:border-[var(--theme-secondary)]'
                      }`}
                    >
                      <span className="block font-brand-heading text-lg leading-tight">{option.title}</span>
                      <span className={`block mt-1 text-xs font-brand-body ${active ? 'text-[#FFF8EC]/75' : 'text-[var(--theme-text-secondary)]'}`}>{option.hint}</span>
                    </button>
                  );
                })}
              </div>
            </fieldset>

            {attending && (
              <>
                <div>
                  <span className={labelClass}>How many of you are coming?</span>
                  <div className="flex items-center justify-between rounded-2xl border border-[var(--theme-secondary)]/40 bg-white/70 p-2">
                    <button type="button" onClick={() => setGuests((g) => Math.max(1, g - 1))} aria-label="One fewer guest" className="w-12 h-12 rounded-xl bg-[var(--theme-background)] text-[var(--theme-primary)] text-2xl cursor-pointer">−</button>
                    <span className="font-brand-heading text-3xl text-[var(--theme-primary)] tabular-nums" aria-live="polite">{guests}</span>
                    <button type="button" onClick={() => setGuests((g) => Math.min(50, g + 1))} aria-label="One more guest" className="w-12 h-12 rounded-xl bg-[var(--theme-background)] text-[var(--theme-primary)] text-2xl cursor-pointer">+</button>
                  </div>
                </div>

                {ceremonies.length > 0 && (
                  <fieldset>
                    <legend className={labelClass}>Which ceremonies will you attend?</legend>
                    <div className="space-y-2">
                      {ceremonies.map((title) => {
                        const checked = chosen.includes(title);
                        return (
                          <button
                            key={title}
                            type="button"
                            role="checkbox"
                            aria-checked={checked}
                            onClick={() => toggleCeremony(title)}
                            className={`w-full flex items-center justify-between gap-3 min-h-12 rounded-xl border px-4 py-3 text-left transition-colors cursor-pointer ${
                              checked ? 'border-[var(--theme-primary)] bg-white' : 'border-[var(--theme-secondary)]/40 bg-white/60'
                            }`}
                          >
                            <span className="font-brand-heading text-lg text-[var(--theme-primary)]">{title}</span>
                            <span className={`w-6 h-6 rounded-md border-2 flex items-center justify-center text-sm ${checked ? 'bg-[var(--theme-primary)] border-[var(--theme-primary)] text-[#FFF8EC]' : 'border-[var(--theme-secondary)]/60'}`}>
                              {checked && '✓'}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </fieldset>
                )}

                <fieldset>
                  <legend className={labelClass}>Food preference</legend>
                  <div className="flex flex-wrap gap-2">
                    {FOOD_OPTIONS.map((option) => (
                      <button
                        key={option.id}
                        type="button"
                        aria-pressed={food === option.id}
                        onClick={() => setFood(food === option.id ? null : option.id)}
                        className={`min-h-11 rounded-full border px-4 text-sm font-brand-body transition-colors cursor-pointer ${
                          food === option.id
                            ? 'border-[var(--theme-primary)] bg-[var(--theme-primary)] text-[#FFF8EC]'
                            : 'border-[var(--theme-secondary)]/50 bg-white/70 text-[var(--theme-text-primary)]'
                        }`}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                <button
                  type="button"
                  role="switch"
                  aria-checked={needsStay}
                  onClick={() => setNeedsStay(!needsStay)}
                  className="w-full flex items-center justify-between gap-4 rounded-2xl border border-[var(--theme-secondary)]/40 bg-white/70 px-4 py-4 text-left cursor-pointer"
                >
                  <span>
                    <span className="block font-brand-heading text-lg text-[var(--theme-primary)]">We need a place to stay</span>
                    <span className="block text-xs text-[var(--theme-text-secondary)] font-brand-body mt-0.5">The family will help with arrangements</span>
                  </span>
                  <span className={`relative w-12 h-7 shrink-0 rounded-full transition-colors ${needsStay ? 'bg-[var(--theme-primary)]' : 'bg-[var(--theme-secondary)]/30'}`}>
                    <span className={`absolute top-1 w-5 h-5 rounded-full bg-white shadow transition-all ${needsStay ? 'left-6' : 'left-1'}`} />
                  </span>
                </button>
              </>
            )}

            {attending !== null && (
              <>
                <div>
                  <label htmlFor="rsvp-phone" className={labelClass}>Phone (optional)</label>
                  <input id="rsvp-phone" type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="So the family can reach you" className={inputClass} />
                </div>
                <div>
                  <label htmlFor="rsvp-message" className={labelClass}>Your blessings (optional)</label>
                  <textarea id="rsvp-message" rows={3} maxLength={1000} value={message} onChange={(e) => setMessage(e.target.value)} placeholder="A few words for the couple" className={`${inputClass} resize-none`} />
                </div>
              </>
            )}

            {error && <p role="alert" className="text-sm text-[var(--theme-primary)] font-brand-body">{error}</p>}

            <button
              type="submit"
              disabled={sending || isBuilder}
              className="w-full min-h-14 rounded-full bg-gradient-to-r from-[var(--theme-primary)] to-[color-mix(in_srgb,var(--theme-primary)_70%,black)] text-[#FFF8EC] text-sm tracking-[0.22em] uppercase font-brand-body shadow-[0_14px_30px_-12px_rgba(60,0,10,0.6)] disabled:opacity-60 cursor-pointer"
            >
              {sending ? 'Sending…' : 'Send my reply'}
            </button>
            {isBuilder && <p className="text-center text-xs text-[var(--theme-text-secondary)] font-brand-body">Guests send their replies here. You will see them under Guests in your studio.</p>}
          </form>
        )}
      </div>
    </section>
  );
}
