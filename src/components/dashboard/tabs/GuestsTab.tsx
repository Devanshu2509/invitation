import { useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Download, Phone, Trash2, BedDouble, Users, Check, X } from 'lucide-react';
import api from '../../../services/api';
import { Mandala } from '../../ui/Ornaments';
import { ConfirmationModal } from '../../ui/ConfirmationModal';

interface EventSummary {
  id: string;
  title: string;
  slug: string;
}

interface Rsvp {
  id: string;
  name: string;
  phone?: string | null;
  attending: boolean;
  guests: number;
  ceremonies: string[];
  food?: string | null;
  needs_stay: boolean;
  message?: string | null;
  created_at: string;
}

const FOOD_LABELS: Record<string, string> = { veg: 'Vegetarian', jain: 'Jain', 'non-veg': 'Non-veg', vegan: 'Vegan' };
type Filter = 'all' | 'attending' | 'declined';

const formatWhen = (iso: string) =>
  new Date(iso).toLocaleString('en-IN', { day: 'numeric', month: 'short', hour: 'numeric', minute: '2-digit' });

/** Builds a spreadsheet-friendly CSV, quoting every cell. */
const toCsv = (rows: Rsvp[]) => {
  const header = ['Name', 'Attending', 'Guests', 'Ceremonies', 'Food', 'Needs stay', 'Phone', 'Message', 'Replied on'];
  const cells = rows.map((r) => [
    r.name, r.attending ? 'Yes' : 'No', String(r.guests), r.ceremonies.join('; '), FOOD_LABELS[r.food || ''] || '',
    r.needs_stay ? 'Yes' : 'No', r.phone || '', r.message || '', new Date(r.created_at).toLocaleString('en-IN'),
  ]);
  return [header, ...cells].map((row) => row.map((c) => `"${c.replace(/"/g, '""')}"`).join(',')).join('\n');
};

export default function GuestsTab() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [events, setEvents] = useState<EventSummary[]>([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  // Replies are stored with the invitation they belong to, so switching invitations shows loading, not stale replies
  const [loaded, setLoaded] = useState<{ eventId: string; replies: Rsvp[]; error: string | null } | null>(null);
  const [filter, setFilter] = useState<Filter>('all');
  const [search, setSearch] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<Rsvp | null>(null);
  const [deleting, setDeleting] = useState(false);

  const eventId = searchParams.get('event') || events[0]?.id || '';
  const event = events.find((e) => e.id === eventId);

  useEffect(() => {
    api.get('/api/events/')
      .then((res) => setEvents(res.data))
      .catch((err) => console.error('Failed to fetch events:', err))
      .finally(() => setLoadingEvents(false));
  }, []);

  useEffect(() => {
    if (!eventId) return;
    let cancelled = false;
    api.get(`/api/events/${eventId}/rsvps`)
      .then((res) => { if (!cancelled) setLoaded({ eventId, replies: res.data, error: null }); })
      .catch((err) => {
        console.error('Failed to fetch replies:', err);
        if (!cancelled) setLoaded({ eventId, replies: [], error: err?.response?.data?.detail || 'Could not load replies right now.' });
      });
    return () => { cancelled = true; };
  }, [eventId]);

  const current = loaded?.eventId === eventId ? loaded : null;
  const replies = useMemo(() => current?.replies || [], [current]);
  const error = current?.error || null;
  const loadingReplies = !!eventId && !current;

  const summary = useMemo(() => {
    const coming = replies.filter((r) => r.attending);
    const perCeremony: Record<string, number> = {};
    const food: Record<string, number> = {};
    coming.forEach((r) => {
      r.ceremonies.forEach((c) => { perCeremony[c] = (perCeremony[c] || 0) + r.guests; });
      if (r.food) food[r.food] = (food[r.food] || 0) + r.guests;
    });
    return {
      families: coming.length,
      people: coming.reduce((sum, r) => sum + r.guests, 0),
      declined: replies.length - coming.length,
      stays: coming.filter((r) => r.needs_stay).length,
      perCeremony,
      food,
    };
  }, [replies]);

  const visible = replies.filter((r) =>
    (filter === 'all' || (filter === 'attending' ? r.attending : !r.attending)) &&
    r.name.toLowerCase().includes(search.trim().toLowerCase()),
  );

  const downloadCsv = () => {
    // A byte-order mark so Excel opens names in Hindi and other scripts correctly
    const blob = new Blob(['﻿', toCsv(replies)], { type: 'text/csv;charset=utf-8' });
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = href;
    link.download = `${event?.slug || 'guests'}-replies.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  const handleDelete = async () => {
    if (!confirmDelete || !eventId) return;
    setDeleting(true);
    try {
      await api.delete(`/api/events/${eventId}/rsvps/${confirmDelete.id}`);
      setLoaded((prev) => prev && { ...prev, replies: prev.replies.filter((r) => r.id !== confirmDelete.id) });
      setConfirmDelete(null);
    } catch (err) {
      console.error('Failed to delete reply:', err);
    } finally {
      setDeleting(false);
    }
  };

  if (!loadingEvents && events.length === 0) {
    return (
      <div className="animate-rise panel frame-gold px-6 py-14 text-center">
        <Mandala className="w-20 h-20 mx-auto text-gold/60" />
        <h2 className="font-display text-3xl text-maroon mt-6">No invitations yet</h2>
        <p className="text-ink-soft font-light mt-2">Create an invitation and your guests' replies will appear here.</p>
        <Link to="/dashboard/invitations?new=1" className="btn-royal mt-8">Create an invitation</Link>
      </div>
    );
  }

  const stats = [
    { label: 'Families coming', value: summary.families },
    { label: 'People coming', value: summary.people },
    { label: 'Declined', value: summary.declined },
    { label: 'Need a stay', value: summary.stays },
  ];

  return (
    <div className="animate-rise space-y-8">
      <div>
        <p className="eyebrow">Guest replies</p>
        <h2 className="display-md text-maroon-deep mt-2">Guests</h2>
      </div>

      {/* Invitation picker */}
      {events.length > 1 && (
        <div className="snap-row !gap-2 -mx-4 px-4 sm:mx-0 sm:px-0" role="tablist" aria-label="Invitation">
          {events.map((e) => (
            <button
              key={e.id}
              role="tab"
              aria-selected={e.id === eventId}
              onClick={() => setSearchParams({ event: e.id })}
              className={`shrink-0 rounded-full px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                e.id === eventId ? 'bg-maroon text-ivory' : 'bg-ivory border border-sandal text-ink hover:border-gold'
              }`}
            >
              {e.title}
            </button>
          ))}
        </div>
      )}

      {/* Totals */}
      <section className="relative isolate overflow-hidden rounded-[28px] bg-royal-night text-ivory p-6 sm:p-8">
        <div className="absolute inset-0 jaali-overlay -z-10" />
        <p className="text-sm text-ivory/70 truncate">{event?.title}</p>
        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-display text-4xl sm:text-5xl text-gold-pale tabular-nums">{loadingReplies ? '–' : s.value}</p>
              <p className="text-[0.62rem] tracking-[0.18em] uppercase text-ivory/60 mt-1">{s.label}</p>
            </div>
          ))}
        </div>
        {Object.keys(summary.perCeremony).length > 0 && (
          <div className="mt-6 pt-5 border-t border-gold-light/20 flex flex-wrap gap-2">
            {Object.entries(summary.perCeremony).map(([name, count]) => (
              <span key={name} className="rounded-full bg-white/[0.07] border border-gold-light/25 px-3 py-1.5 text-xs">
                {name} <span className="text-gold-pale ml-1">{count}</span>
              </span>
            ))}
            {Object.entries(summary.food).map(([kind, count]) => (
              <span key={kind} className="rounded-full bg-gold-light/15 px-3 py-1.5 text-xs text-gold-pale">
                {FOOD_LABELS[kind] || kind} · {count}
              </span>
            ))}
          </div>
        )}
      </section>

      {/* Tools */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-soft/60 pointer-events-none" />
          <input type="search" value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name" aria-label="Search replies" className="field !rounded-full pl-11" />
        </div>
        <div className="flex gap-2">
          <div className="flex flex-1 p-1 rounded-full bg-parchment border border-sandal">
            {(['all', 'attending', 'declined'] as Filter[]).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                aria-pressed={filter === f}
                className={`flex-1 px-3 py-2 rounded-full text-[0.66rem] tracking-[0.14em] uppercase transition-colors cursor-pointer ${filter === f ? 'bg-maroon text-ivory' : 'text-ink-soft'}`}
              >
                {f}
              </button>
            ))}
          </div>
          <button onClick={downloadCsv} disabled={replies.length === 0} className="btn-outline !min-h-[2.9rem] !px-4" aria-label="Download replies as CSV" title="Download CSV">
            <Download className="w-4 h-4" />
            <span className="hidden sm:inline">CSV</span>
          </button>
        </div>
      </div>

      {/* Replies */}
      {error ? (
        <div className="panel p-6 text-sm text-kumkum">{error}</div>
      ) : loadingReplies || loadingEvents ? (
        <div className="space-y-3">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-24 rounded-[22px] bg-[linear-gradient(110deg,#F4EAD7_30%,#FBF6EC_50%,#F4EAD7_70%)] bg-[length:200%_100%] animate-[shimmer_1.6s_linear_infinite]" />
          ))}
        </div>
      ) : visible.length === 0 ? (
        <div className="panel px-6 py-12 text-center">
          <Users className="w-10 h-10 mx-auto text-gold/60" strokeWidth={1.4} />
          <p className="font-display text-2xl text-maroon mt-4">{replies.length === 0 ? 'No replies yet' : 'No replies match'}</p>
          <p className="text-sm text-ink-soft font-light mt-2 max-w-sm mx-auto">
            {replies.length === 0 ? 'Share your invitation link and replies will appear here as guests respond.' : 'Try a different name or filter.'}
          </p>
          {replies.length === 0 && <Link to="/dashboard/links" className="btn-outline mt-6">Share invitation</Link>}
        </div>
      ) : (
        <ul className="space-y-3">
          {visible.map((r) => (
            <li key={r.id} className="panel p-5">
              <div className="flex items-start gap-3">
                <span className={`mt-0.5 w-9 h-9 shrink-0 rounded-full flex items-center justify-center ${r.attending ? 'bg-[#E7F1E6] text-[#2F6B3A]' : 'bg-parchment text-ink-soft'}`}>
                  {r.attending ? <Check className="w-4 h-4" /> : <X className="w-4 h-4" />}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="font-display text-xl text-ink truncate">{r.name}</p>
                    <span className="text-[0.66rem] text-ink-soft shrink-0">{formatWhen(r.created_at)}</span>
                  </div>
                  <p className="text-sm text-ink-soft mt-0.5">
                    {r.attending ? `Coming · ${r.guests} ${r.guests === 1 ? 'person' : 'people'}` : 'Unable to attend'}
                    {r.food && ` · ${FOOD_LABELS[r.food] || r.food}`}
                  </p>
                  {r.attending && r.ceremonies.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {r.ceremonies.map((c) => (
                        <span key={c} className="rounded-full bg-parchment px-2.5 py-1 text-xs text-maroon">{c}</span>
                      ))}
                    </div>
                  )}
                  {r.needs_stay && (
                    <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-gold"><BedDouble className="w-3.5 h-3.5" /> Needs a place to stay</p>
                  )}
                  {r.message && <p className="mt-3 text-sm text-ink font-display italic leading-relaxed">“{r.message}”</p>}
                  <div className="mt-3 flex items-center gap-4">
                    {r.phone && (
                      <a href={`tel:${r.phone}`} className="inline-flex items-center gap-1.5 text-xs text-maroon hover:underline underline-offset-4">
                        <Phone className="w-3.5 h-3.5" /> {r.phone}
                      </a>
                    )}
                    <button onClick={() => setConfirmDelete(r)} className="ml-auto inline-flex items-center gap-1.5 text-xs text-ink-soft hover:text-kumkum cursor-pointer" aria-label={`Remove reply from ${r.name}`}>
                      <Trash2 className="w-3.5 h-3.5" /> Remove
                    </button>
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}

      <ConfirmationModal
        isOpen={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        onConfirm={handleDelete}
        title="Remove this reply?"
        message={`The reply from ${confirmDelete?.name || 'this guest'} will be removed from your list. This can't be undone.`}
        confirmText="Remove"
        cancelText="Keep it"
        isLoading={deleting}
      />
    </div>
  );
}
