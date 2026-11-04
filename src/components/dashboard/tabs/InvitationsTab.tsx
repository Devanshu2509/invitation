import { useEffect, useState } from 'react';
import { Plus, Search, Trash2, ExternalLink, PenLine, Users } from 'lucide-react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import { useBuilderStore } from '../../../store/useBuilderStore';
import api from '../../../services/api';
import CreationWizard from './CreationWizard';
import { ConfirmationModal } from '../../ui/ConfirmationModal';
import { Mandala } from '../../ui/Ornaments';
import { THEME_DEFAULTS } from '../../../core/ThemeDefaults';
import { THEME_CATALOG, OCCASIONS } from '../../../core/themeCatalog';

interface Event {
  id: string;
  title: string;
  slug: string;
  event_type: string;
  created_at: string;
  user_id: string;
  config: any;
}

const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });

export default function InvitationsTab() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { setConfig } = useBuilderStore();

  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  // ?new=1 opens the wizard; ?theme=<id> starts it with that design picked
  const showWizard = searchParams.has('new');
  const initialThemeId = searchParams.get('theme') || undefined;

  const openWizard = () => navigate('/dashboard/invitations?new=1');
  const handleCancelWizard = () => navigate('/dashboard/invitations', { replace: true });

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await api.get('/api/events/');
      setEvents(response.data);
    } catch (err) {
      console.error('Failed to fetch events:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleConfigure = (event: Event) => {
    setConfig(event.config, event.id);
    navigate(`/editor/${event.slug}`);
  };

  const handleDelete = async () => {
    if (!confirmDeleteId) return;

    setDeletingId(confirmDeleteId);
    try {
      await api.delete(`/api/events/${confirmDeleteId}`);
      setEvents(events.filter(e => e.id !== confirmDeleteId));
      setConfirmDeleteId(null);
    } catch (err) {
      console.error('Failed to delete event:', err);
    } finally {
      setDeletingId(null);
    }
  };

  const handleCreateComplete = async (data: { title: string; slug: string; category: string; theme: string }) => {
    try {
      const themeDefaults = THEME_DEFAULTS[data.theme] || THEME_DEFAULTS['royal-indian'];

      const fullConfig = {
        ...themeDefaults,
        title: data.title,
        slug: data.slug,
        principals: themeDefaults.principals || [],
        global: {
          ...themeDefaults.global,
          date: new Date().toISOString()
        }
      };

      const response = await api.post('/api/events/', {
        title: data.title,
        slug: data.slug,
        event_type: data.category,
        config: fullConfig
      });
      handleConfigure(response.data);
    } catch (err: any) {
      console.error('Failed to create event:', err);
      alert(err?.response?.data?.detail || 'Failed to create event. Make sure the slug is unique.');
    }
  };

  const filteredEvents = events.filter(e =>
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    e.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (showWizard) {
    return (
      <CreationWizard
        onCancel={handleCancelWizard}
        onCreate={handleCreateComplete}
        initialStep={initialThemeId ? 3 : 1}
        initialThemeId={initialThemeId}
      />
    );
  }

  return (
    <div className="animate-rise">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div>
          <p className="eyebrow">Your collection</p>
          <h2 className="display-md text-maroon-deep mt-2">Invitations</h2>
        </div>
        <div className="flex gap-3">
          <div className="relative flex-1 lg:flex-none">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-ink-soft/60 pointer-events-none" />
            <input
              type="search"
              placeholder="Search invitations"
              aria-label="Search invitations"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="field !rounded-full pl-11 lg:w-72"
            />
          </div>
          <button onClick={openWizard} className="hidden md:inline-flex btn-royal">
            <Plus className="w-4 h-4" />
            New
          </button>
        </div>
      </div>

      {loading && events.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-8">
          {[0, 1, 2].map((i) => (
            <div key={i} className="h-52 rounded-[22px] bg-[linear-gradient(110deg,#F4EAD7_30%,#FBF6EC_50%,#F4EAD7_70%)] bg-[length:200%_100%] animate-[shimmer_1.6s_linear_infinite]" />
          ))}
        </div>
      ) : filteredEvents.length === 0 ? (
        <div className="panel frame-gold mt-8 px-6 py-14 text-center">
          <Mandala className="w-24 h-24 mx-auto text-gold/60 animate-slow-spin" />
          <h3 className="font-display text-3xl text-maroon mt-6">{searchTerm ? 'Nothing found' : 'No invitations yet'}</h3>
          <p className="text-ink-soft font-light max-w-md mx-auto mt-3">
            {searchTerm ? `No invitation matches "${searchTerm}".` : 'Begin with a design you love. You can change every word, colour and photograph afterwards.'}
          </p>
          {!searchTerm && (
            <button onClick={openWizard} className="btn-royal mt-8">
              <Plus className="w-4 h-4" />
              Create your first invitation
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4 mt-8">
          {filteredEvents.map((event) => {
            const occasion = OCCASIONS.find((o) => o.id === event.event_type);
            const theme = THEME_CATALOG.find((t) => t.id === event.config?.theme?.id);

            return (
              <article key={event.id} className="panel overflow-hidden flex flex-col transition-shadow hover:shadow-[0_20px_40px_-20px_rgba(62,10,18,0.35)]">
                {/* Royal band with the occasion */}
                <div className="relative bg-royal-night text-ivory px-5 py-4 flex items-center justify-between overflow-hidden">
                  <Mandala className="absolute -right-8 -top-8 w-28 h-28 text-gold-light/15" />
                  <div className="relative">
                    <p className="font-deva text-gold-light text-lg leading-tight">{occasion?.deva || event.event_type}</p>
                    <p className="text-[0.6rem] tracking-[0.2em] uppercase text-ivory/55 mt-0.5">{theme?.name || occasion?.label}</p>
                  </div>
                  <button
                    onClick={() => setConfirmDeleteId(event.id)}
                    disabled={deletingId === event.id}
                    aria-label={`Delete ${event.title}`}
                    className="relative w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-ivory/50 hover:text-ivory hover:bg-white/10 transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" strokeWidth={1.6} />
                  </button>
                </div>

                <div className="px-5 pt-5 pb-5 flex-1">
                  <h3 className="font-display text-[1.65rem] leading-tight text-ink">{event.title}</h3>
                  <p className="text-sm text-maroon mt-1.5 truncate">{window.location.host}/{event.slug}</p>
                  <p className="text-xs text-ink-soft/80 mt-3">Created {formatDate(event.created_at)}</p>
                </div>

                <div className="grid grid-cols-3 gap-2 px-4 pb-4">
                  <button onClick={() => handleConfigure(event)} className="btn-royal !min-h-[2.75rem] !px-3 !text-[0.68rem]">
                    <PenLine className="w-3.5 h-3.5" />
                    Edit
                  </button>
                  <a href={`/${event.slug}`} target="_blank" rel="noreferrer" className="btn-outline !min-h-[2.75rem] !px-3 !text-[0.68rem]">
                    <ExternalLink className="w-3.5 h-3.5" />
                    View
                  </a>
                  <Link to={`/dashboard/guests?event=${event.id}`} className="btn-outline !min-h-[2.75rem] !px-3 !text-[0.68rem]">
                    <Users className="w-3.5 h-3.5" />
                    Guests
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
      <ConfirmationModal
        isOpen={!!confirmDeleteId}
        onClose={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete this invitation?"
        message="This takes the invitation offline and removes it from your dashboard. Guests will no longer be able to open its link. The link stays reserved and can't be reused for a new event."
        confirmText="Delete"
        cancelText="Keep it"
        isLoading={!!deletingId}
      />
    </div>
  );
}
