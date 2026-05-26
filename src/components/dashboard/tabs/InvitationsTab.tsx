import React, { useEffect, useState } from 'react';
import { Plus, Calendar, Settings2, Link as LinkIcon, Loader2, Heart, Gift, PartyPopper, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBuilderStore } from '../../../store/useBuilderStore';
import api from '../../../services/api';
import CreationWizard from './CreationWizard';
import { ConfirmationModal } from '../../ui/ConfirmationModal';
import { Loading } from '../../ui/Loading';
import { THEME_DEFAULTS } from '../../../core/ThemeDefaults';

interface Event {
  id: string;
  title: string;
  slug: string;
  event_type: string;
  created_at: string;
  user_id: string;
  config: any;
}

const CATEGORY_MAP: Record<string, any> = {
  wedding: { icon: Heart, color: 'bg-rose-50 text-rose-600' },
  birthday: { icon: Gift, color: 'bg-indigo-50 text-indigo-600' },
  reception: { icon: PartyPopper, color: 'bg-amber-50 text-amber-600' },
};

export default function InvitationsTab({ initialWizardData, onWizardClose }: { initialWizardData?: any, onWizardClose?: () => void }) {
  const navigate = useNavigate();
  const { setConfig } = useBuilderStore();
  
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [showWizard, setShowWizard] = useState(!!initialWizardData);
  
  // Close wizard helper
  const handleCancelWizard = () => {
    setShowWizard(false);
    onWizardClose?.();
  };
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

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
      setShowWizard(false);
      fetchEvents();
      handleConfigure(response.data);
    } catch (err) {
      console.error('Failed to create event:', err);
      alert('Failed to create event. Make sure the slug is unique.');
    }
  };

  const [searchTerm, setSearchTerm] = useState('');

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.slug.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (showWizard) {
    return (
      <CreationWizard 
        onCancel={handleCancelWizard} 
        onCreate={handleCreateComplete} 
        initialStep={initialWizardData?.step}
        initialThemeId={initialWizardData?.themeId}
      />
    );
  }

  if (loading && events.length === 0) {
    return (
      <div className="relative py-40 flex items-center justify-center">
        <Loading message="Fetching your premium collection..." fullScreen={false} />
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-4">
        <div>
          <h2 className="text-3xl font-black text-slate-900">Your Invitations</h2>
          <p className="text-slate-500 mt-1 font-medium text-lg">Manage and grow your digital events.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4">
          <div className="relative">
            <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
               <LinkIcon className="w-4 h-4" />
            </span>
            <input 
              type="text" 
              placeholder="Search invitations..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-11 pr-6 py-4 bg-white border border-slate-100 rounded-2xl text-sm font-bold focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-200 outline-none transition-all w-full sm:w-64"
            />
          </div>
          <button 
            onClick={() => setShowWizard(true)}
            className="flex items-center justify-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-2xl hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 font-black group"
          >
            <Plus className="w-5 h-5 group-hover:rotate-90 transition-transform" />
            New Event
          </button>
        </div>
      </div>

      {filteredEvents.length === 0 ? (
        <div className="bg-white rounded-[40px] border border-slate-50 p-20 text-center flex flex-col items-center shadow-sm">
          <div className="w-32 h-32 bg-indigo-50 rounded-[40px] flex items-center justify-center mb-8 rotate-3">
            <Calendar className="w-16 h-16 text-indigo-500 -rotate-3" />
          </div>
          <h3 className="text-3xl font-black text-slate-900 mb-4">{searchTerm ? 'No results found' : 'Empty Gallery'}</h3>
          <p className="text-slate-500 max-w-md mx-auto mb-10 text-xl leading-relaxed">
            {searchTerm ? `We couldn't find any invitations matching "${searchTerm}"` : 'Ready to wow your guests? Start by creating your first premium digital invitation.'}
          </p>
          {!searchTerm && (
            <button 
              onClick={() => setShowWizard(true)}
              className="flex items-center gap-3 px-10 py-5 bg-indigo-600 text-white rounded-[24px] hover:bg-indigo-700 transition-all font-black shadow-2xl shadow-indigo-100 text-lg"
            >
              Get Started
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredEvents.map((event) => {
            const catInfo = CATEGORY_MAP[event.event_type] || { icon: Heart, color: 'bg-slate-100 text-slate-600' };
            const Icon = catInfo.icon;
            
            return (
              <div key={event.id} className="group bg-white rounded-[40px] border border-slate-50 shadow-sm p-8 flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                <div className="flex items-start justify-between mb-8">
                  <div className={`w-16 h-16 rounded-[24px] flex items-center justify-center shadow-sm group-hover:scale-110 transition-transform duration-500 ${catInfo.color}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  <div className="flex flex-col items-end">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        setConfirmDeleteId(event.id);
                      }}
                      disabled={deletingId === event.id}
                      className="text-slate-300 hover:text-rose-500 transition-colors p-2 mb-1"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                    <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">{event.event_type}</span>
                  </div>
                </div>
                
                <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{event.title}</h3>
                <p className="text-slate-400 mb-10 flex-1 font-mono font-bold text-sm tracking-tight opacity-60">
                  /{event.slug}
                </p>
                
                <div className="flex gap-4">
                  <button 
                    onClick={() => handleConfigure(event)}
                    className="flex-1 flex items-center justify-center gap-3 py-4 bg-slate-900 text-white rounded-[24px] font-black hover:bg-indigo-600 transition-all text-sm shadow-lg"
                  >
                    <Settings2 className="w-5 h-5" />
                    Configure
                  </button>
                  <button 
                    onClick={() => window.open(`/${event.slug}`, '_blank')}
                    className="flex items-center justify-center w-14 h-14 bg-white border-2 border-slate-50 text-slate-400 rounded-[24px] hover:text-indigo-600 hover:border-indigo-100 hover:bg-indigo-50 transition-all shadow-sm"
                  >
                    <LinkIcon className="w-6 h-6" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
      <ConfirmationModal
        isOpen={!!confirmDeleteId}
        onClose={() => setConfirmDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Invitation?"
        message="This will permanently delete this event and its unique slug. This action cannot be undone."
        confirmText="Delete Event"
        cancelText="Keep Event"
        isLoading={!!deletingId}
      />
    </div>
  );
}
