import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Plus, ArrowRight, ArrowUpRight, Palette, Link as LinkIcon, QrCode, Music, Users } from 'lucide-react';
import api from '../../../services/api';
import { useAuthStore } from '../../../store/useAuthStore';
import { Mandala, ArchFrame } from '../../ui/Ornaments';
import { ThemePreview } from '../../ui/ThemePreview';
import { THEME_CATALOG, OCCASIONS } from '../../../core/themeCatalog';

interface EventSummary {
  id: string;
  title: string;
  slug: string;
  event_type: string;
  created_at: string;
}

interface OverviewTabProps {
  onNewEvent: () => void;
  onUseTemplate: (themeId: string) => void;
}

export default function OverviewTab({ onNewEvent, onUseTemplate }: OverviewTabProps) {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const [events, setEvents] = useState<EventSummary[]>([]);
  const [loading, setLoading] = useState(true);

  const firstName = (user?.full_name || user?.email?.split('@')[0] || '').split(' ')[0];

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const response = await api.get('/api/events/');
        setEvents(response.data);
      } catch (err) {
        console.error('Failed to fetch events:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);

  const recent = [...events]
    .sort((a, b) => b.created_at.localeCompare(a.created_at))
    .slice(0, 3);

  const quickActions = [
    { label: 'Guest replies', icon: Users, to: '/dashboard/guests' },
    { label: 'Browse themes', icon: Palette, to: '/dashboard/demos' },
    { label: 'Share links', icon: LinkIcon, to: '/dashboard/links' },
    { label: 'QR for cards', icon: QrCode, to: '/dashboard/links' },
  ];

  return (
    <div className="space-y-10 animate-rise">
      {/* Greeting */}
      <section className="relative isolate overflow-hidden rounded-[28px] bg-royal-night text-ivory p-6 sm:p-10">
        <div className="absolute inset-0 jaali-overlay -z-10" />
        <Mandala className="absolute -right-20 -top-20 w-72 h-72 sm:w-96 sm:h-96 text-gold-light/15 animate-slow-spin -z-10" petals={24} />
        <p className="font-deva text-gold-light text-lg">नमस्ते</p>
        <h2 className="display-md mt-1">
          {firstName ? <>Welcome, <span className="italic text-gold-gradient">{firstName}</span></> : 'Welcome'}
        </h2>
        <p className="mt-3 text-ivory/65 font-light max-w-md">
          {loading
            ? 'Gathering your invitations…'
            : events.length === 0
              ? 'Your studio is ready. Let us craft your first invitation.'
              : `${events.length} ${events.length === 1 ? 'invitation is' : 'invitations are'} live for your guests.`}
        </p>
        <button onClick={onNewEvent} className="btn-gold mt-7">
          <Plus className="w-4 h-4" />
          New invitation
        </button>
      </section>

      {/* Quick actions */}
      <section className="snap-row !gap-3 -mx-4 px-4 sm:mx-0 sm:px-0">
        {quickActions.map((action) => (
          <Link key={action.label} to={action.to} className="flex items-center gap-3 rounded-full border border-sandal bg-ivory pl-2 pr-5 py-2 hover:border-gold transition-colors">
            <span className="w-9 h-9 rounded-full bg-parchment flex items-center justify-center text-maroon">
              <action.icon className="w-4 h-4" strokeWidth={1.6} />
            </span>
            <span className="text-[0.72rem] tracking-[0.14em] uppercase text-ink whitespace-nowrap">{action.label}</span>
          </Link>
        ))}
      </section>

      {/* Recent invitations */}
      <section>
        <div className="flex items-baseline justify-between mb-4">
          <h3 className="font-display text-[1.75rem] text-maroon-deep">Your invitations</h3>
          {events.length > 0 && (
            <Link to="/dashboard/invitations" className="text-[0.68rem] tracking-[0.2em] uppercase text-gold hover:text-maroon transition-colors flex items-center gap-1">
              View all <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>

        {loading ? (
          <div className="h-24 rounded-[22px] bg-[linear-gradient(110deg,#F4EAD7_30%,#FBF6EC_50%,#F4EAD7_70%)] bg-[length:200%_100%] animate-[shimmer_1.6s_linear_infinite]" />
        ) : recent.length === 0 ? (
          <button onClick={onNewEvent} className="w-full panel border-dashed !border-gold/50 p-8 flex flex-col items-center text-center hover:bg-ivory transition-colors cursor-pointer">
            <span className="w-14 h-14 rounded-full bg-parchment flex items-center justify-center text-maroon">
              <Plus className="w-6 h-6" />
            </span>
            <span className="font-display text-2xl text-maroon mt-4">Create your first invitation</span>
            <span className="text-sm text-ink-soft font-light mt-1">It takes about two minutes to begin.</span>
          </button>
        ) : (
          <ul className="space-y-3">
            {recent.map((event) => {
              const occasion = OCCASIONS.find((o) => o.id === event.event_type);
              return (
                <li key={event.id}>
                  <button
                    onClick={() => navigate(`/editor/${event.slug}`)}
                    className="w-full panel flex items-center gap-4 p-4 text-left hover:border-gold/60 transition-colors cursor-pointer"
                  >
                    <span className="w-12 h-12 shrink-0 rounded-2xl bg-royal-night flex items-center justify-center font-deva text-gold-light text-lg">
                      {occasion?.deva.slice(0, 1) || '✦'}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl text-ink truncate">{event.title}</span>
                      <span className="block text-xs text-ink-soft truncate mt-0.5">/{event.slug}</span>
                    </span>
                    <ArrowUpRight className="w-5 h-5 text-gold shrink-0" />
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* Featured designs */}
      <section>
        <div className="flex items-baseline justify-between mb-5">
          <h3 className="font-display text-[1.75rem] text-maroon-deep">Start from a design</h3>
          <Link to="/dashboard/demos" className="text-[0.68rem] tracking-[0.2em] uppercase text-gold hover:text-maroon transition-colors flex items-center gap-1">
            All themes <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
        <div className="snap-row lg:grid lg:grid-cols-4 -mx-4 px-4 sm:mx-0 sm:px-0 pb-2">
          {THEME_CATALOG.map((theme) => (
            <div key={theme.id} className="w-[58vw] sm:w-[34vw] lg:w-auto">
              <div className="px-2 pt-2">
                <ArchFrame className="aspect-[3/4]">
                  <ThemePreview themeId={theme.id} title={`${theme.name} preview`} className="w-full h-full" />
                </ArchFrame>
              </div>
              <p className="font-display text-xl text-maroon-deep mt-4">{theme.name}</p>
              <button onClick={() => onUseTemplate(theme.id)} className="mt-1 text-[0.66rem] tracking-[0.2em] uppercase text-gold hover:text-maroon transition-colors cursor-pointer">
                Use this design →
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Tip */}
      <section className="panel p-6 flex items-start gap-4">
        <span className="w-11 h-11 shrink-0 rounded-full bg-parchment flex items-center justify-center text-maroon">
          <Music className="w-5 h-5" strokeWidth={1.6} />
        </span>
        <div>
          <p className="font-display text-xl text-maroon-deep">Set the mood with music</p>
          <p className="text-sm text-ink-soft font-light mt-1 leading-relaxed">
            In the editor, add a shehnai or a family favourite. It begins softly once guests open the envelope.
          </p>
        </div>
      </section>
    </div>
  );
}
