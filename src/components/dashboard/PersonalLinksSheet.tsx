import { useState } from 'react';
import { X, Plus, Copy, Check, Eye, Send, Loader2, ListPlus } from 'lucide-react';
import api from '../../services/api';
import { Portal } from '../ui/Portal';
import { personalLink, whatsappShareUrl, type GuestEntry } from '../../core/guestLinks';

export interface ShareableEvent {
  id: string;
  title: string;
  slug: string;
  event_type: string;
  config?: any;
}

interface PersonalLinksSheetProps {
  event: ShareableEvent;
  onClose: () => void;
  onSaved: (event: ShareableEvent) => void;
}

const newId = () => `g_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;

/** Personal invitation links: one per guest family, each opening a greeting with their name. */
export default function PersonalLinksSheet({ event, onClose, onSaved }: PersonalLinksSheetProps) {
  const [guests, setGuests] = useState<GuestEntry[]>(() => event.config?.guestList || []);
  const [name, setName] = useState('');
  const [bulkOpen, setBulkOpen] = useState(false);
  const [bulk, setBulk] = useState('');
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // The list is stored inside the invitation, so saving sends the invitation back with it
  const save = async (next: GuestEntry[]) => {
    const previous = guests;
    setGuests(next);
    setSaving(true);
    setError(null);
    const config = { ...(event.config || {}), guestList: next };
    try {
      await api.put(`/api/events/${event.id}`, { title: event.title, slug: event.slug, event_type: event.event_type, config });
      onSaved({ ...event, config });
    } catch (err: any) {
      console.error('Failed to save guest list:', err);
      setGuests(previous);
      setError(err?.response?.data?.detail || 'Could not save the guest list. Please try again.');
    } finally {
      setSaving(false);
    }
  };

  const addNames = (raw: string[]) => {
    const known = new Set(guests.map((g) => g.name.toLowerCase()));
    const fresh: GuestEntry[] = [];
    raw.map((n) => n.replace(/\s+/g, ' ').trim().slice(0, 60)).filter(Boolean).forEach((n) => {
      if (known.has(n.toLowerCase())) return;
      known.add(n.toLowerCase());
      fresh.push({ id: newId(), name: n });
    });
    if (fresh.length) save([...guests, ...fresh]);
  };

  const markSent = (id: string) => {
    const next = guests.map((g) => (g.id === id ? { ...g, sentAt: new Date().toISOString() } : g));
    save(next);
  };

  const copy = (guest: GuestEntry) => {
    navigator.clipboard.writeText(personalLink(event.slug, guest.name));
    setCopiedId(guest.id);
    setTimeout(() => setCopiedId(null), 2000);
    if (!guest.sentAt) markSent(guest.id);
  };

  const sentCount = guests.filter((g) => g.sentAt).length;
  const iconButton = 'w-11 h-11 shrink-0 rounded-full flex items-center justify-center border border-sandal text-ink-soft hover:text-maroon hover:border-gold transition-colors cursor-pointer';

  return (
    <Portal>
      <div className="site fixed inset-0 z-[300] flex items-end sm:items-center justify-center sm:p-6 !bg-transparent" role="dialog" aria-modal="true" aria-label={`Personal links for ${event.title}`}>
        <div className="absolute inset-0 bg-night/75 backdrop-blur-sm" onClick={onClose} />
        <div className="relative w-full sm:max-w-xl max-h-[92dvh] flex flex-col bg-ivory rounded-t-[28px] sm:rounded-[28px] shadow-2xl animate-rise">
          {/* Header */}
          <div className="shrink-0 relative flex items-start justify-between gap-4 px-5 sm:px-8 pt-5 pb-4 border-b border-sandal">
            <span className="sm:hidden absolute left-1/2 top-2 -translate-x-1/2 w-10 h-1 rounded-full bg-sandal" aria-hidden="true" />
            <div className="min-w-0 pt-2">
              <p className="eyebrow">Personal links</p>
              <h3 className="font-display text-2xl sm:text-3xl text-maroon-deep truncate">{event.title}</h3>
              <p className="text-sm text-ink-soft font-light mt-1">Each family gets its own link, and the invitation greets them by name.</p>
            </div>
            <button onClick={onClose} aria-label="Close" className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-ink-soft hover:text-maroon hover:bg-parchment transition-colors cursor-pointer">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Add guests */}
          <div className="shrink-0 px-5 sm:px-8 pt-4 pb-3 space-y-3">
            <form
              onSubmit={(e) => { e.preventDefault(); addNames([name]); setName(''); }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Sharma Parivar"
                aria-label="Guest or family name"
                maxLength={60}
                className="field flex-1 min-w-0"
              />
              <button type="submit" disabled={!name.trim()} className="btn-royal !px-5 shrink-0">
                <Plus className="w-4 h-4" />
                Add
              </button>
            </form>
            <button type="button" onClick={() => setBulkOpen(!bulkOpen)} className="inline-flex items-center gap-1.5 text-xs text-ink-soft hover:text-maroon cursor-pointer">
              <ListPlus className="w-3.5 h-3.5" />
              {bulkOpen ? 'Hide' : 'Add many at once'}
            </button>
            {bulkOpen && (
              <div className="space-y-2">
                <textarea
                  value={bulk}
                  onChange={(e) => setBulk(e.target.value)}
                  rows={4}
                  placeholder={'One name per line, e.g.\nSharma Parivar\nVerma Ji & Family\nRohit & Neha'}
                  aria-label="Guest names, one per line"
                  className="field resize-none"
                />
                <button
                  type="button"
                  disabled={!bulk.trim()}
                  onClick={() => { addNames(bulk.split(/\n|,/)); setBulk(''); setBulkOpen(false); }}
                  className="btn-outline w-full"
                >
                  Add all
                </button>
              </div>
            )}
            <div className="flex items-center justify-between text-xs text-ink-soft" aria-live="polite">
              <span>{guests.length} {guests.length === 1 ? 'guest' : 'guests'} · {sentCount} sent</span>
              <span className="flex items-center gap-1.5">
                {saving ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Saving…</> : guests.length > 0 && <><Check className="w-3.5 h-3.5" /> Saved</>}
              </span>
            </div>
            {error && <p className="text-xs text-kumkum">{error}</p>}
          </div>

          {/* Guest list */}
          <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-8 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
            {guests.length === 0 ? (
              <p className="text-center text-sm text-ink-soft font-light py-10">Add the families you are inviting, then send each their own link.</p>
            ) : (
              <ul className="divide-y divide-sandal">
                {guests.map((guest) => {
                  const link = personalLink(event.slug, guest.name);
                  return (
                    <li key={guest.id} className="py-3 flex items-center gap-2">
                      <div className="flex-1 min-w-0">
                        <p className="text-ink truncate">{guest.name}</p>
                        <p className="text-xs text-ink-soft">
                          {guest.sentAt ? <span className="text-[#2F6B3A]">✓ Sent</span> : 'Not sent yet'}
                        </p>
                      </div>
                      <a
                        href={whatsappShareUrl(guest.name, event.title, link)}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => { if (!guest.sentAt) markSent(guest.id); }}
                        className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center bg-maroon text-ivory hover:bg-kumkum transition-colors"
                        aria-label={`Send to ${guest.name} on WhatsApp`}
                        title="Send on WhatsApp"
                      >
                        <Send className="w-4 h-4" />
                      </a>
                      <button onClick={() => copy(guest)} className={iconButton} aria-label={`Copy link for ${guest.name}`} title="Copy link">
                        {copiedId === guest.id ? <Check className="w-4 h-4 text-[#2F6B3A]" /> : <Copy className="w-4 h-4" />}
                      </button>
                      <a href={link} target="_blank" rel="noopener noreferrer" className={`${iconButton} hidden sm:flex`} aria-label={`Preview ${guest.name}'s invitation`} title="Preview">
                        <Eye className="w-4 h-4" />
                      </a>
                      <button onClick={() => save(guests.filter((g) => g.id !== guest.id))} className={iconButton} aria-label={`Remove ${guest.name}`} title="Remove">
                        <X className="w-4 h-4" />
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      </div>
    </Portal>
  );
}
