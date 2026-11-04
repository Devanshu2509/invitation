import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ThemeProvider } from '../core/ThemeProvider';
import { EventRenderer } from '../core/EventRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { useAuthStore } from '../store/useAuthStore';
import { ChevronLeft, Loader2, Check, ExternalLink, CalendarClock, LayoutList, Palette, Eye, X, PenLine } from 'lucide-react';
import api from '../services/api';
import { BuilderPanel } from '../components/builder/BuilderPanel';
import { BUILDER_TABS, type BuilderTab } from '../components/builder/builderTabs';
import { sectionMeta } from '../components/builder/labels';
import { Loading } from '../components/ui/Loading';
import { Mandala } from '../components/ui/Ornaments';
import { Portal } from '../components/ui/Portal';
import { ConfirmationModal } from '../components/ui/ConfirmationModal';
import { healEventConfig } from '../core/ThemeDefaults';
import { refreshLinkPreview } from '../core/linkPreview';

const TAB_ICONS: Record<BuilderTab, typeof Palette> = {
  details: CalendarClock,
  sections: LayoutList,
  style: Palette,
};

const isPhoneLayout = () => window.matchMedia('(max-width: 1023px)').matches;

/**
 * EditorPage — The builder workspace for event owners.
 * Route: /editor/:slug
 * Large screens: controls on the left, live invitation on the right.
 * Phones: the invitation fills the screen; a dock opens the controls in a sheet.
 */
export default function EditorPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { config, setMode, setConfig, activeEventId, selectedBlockId, setSelectedBlockId } = useBuilderStore();
  const { user, isAuthenticated } = useAuthStore();

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [eventType, setEventType] = useState('wedding');
  const [error, setError] = useState<string | null>(null);
  const [toast, setToast] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [activeTab, setActiveTab] = useState<BuilderTab>('details');
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirmLeave, setConfirmLeave] = useState(false);

  // Unsaved changes: compare against what was last loaded or saved
  const [savedSnapshot, setSavedSnapshot] = useState<string | null>(null);
  const currentSnapshot = useMemo(() => JSON.stringify(config), [config]);
  const dirty = savedSnapshot !== null && currentSnapshot !== savedSnapshot;

  // Always force builder mode on this page
  useEffect(() => {
    setMode('builder');
    return () => {
      setMode('live'); // Reset to live when leaving editor
      setSelectedBlockId(null);
    };
  }, [setMode, setSelectedBlockId]);

  useEffect(() => {
    const fetchEvent = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await api.get(`/api/events/public/${slug}`);
        const eventData = response.data;

        // Check ownership — redirect non-owners to the public page
        if (!isAuthenticated || user?.id !== eventData.user_id) {
          navigate(`/${slug}`, { replace: true });
          return;
        }

        setEventType(eventData.event_type || 'wedding');

        const healed = healEventConfig(eventData, slug);
        setConfig(healed, eventData.id);
        setSavedSnapshot(JSON.stringify(healed));
      } catch (err) {
        console.error('Event not found:', err);
        setError('We couldn\'t find that invitation. Please check the link and try again.');
      } finally {
        setLoading(false);
      }
    };

    if (slug) fetchEvent();
  }, [slug, user, isAuthenticated, setConfig, navigate]);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  // After a save, quietly redraw the WhatsApp link-preview image if what it shows has changed
  const refreshPreviewAfterSave = useCallback((savedConfig: any) => {
    if (!activeEventId || !slug) return;
    refreshLinkPreview({ id: activeEventId, title: savedConfig.title || 'My Invitation', slug, event_type: eventType, config: savedConfig })
      .then((next) => {
        if (!next) return;
        const og = { ogImage: next.ogImage, ogKey: next.ogKey };
        // Keep the editor in step without marking anything unsaved or overwriting newer edits
        setSavedSnapshot((prev) => (prev ? JSON.stringify({ ...JSON.parse(prev), ...og }) : prev));
        const live = useBuilderStore.getState();
        live.setConfig({ ...live.config, ...og }, activeEventId);
      })
      .catch((err) => console.warn('Link preview not updated:', err));
  }, [activeEventId, slug, eventType]);

  const handleSave = useCallback(async () => {
    if (!activeEventId || saving) return false;
    setSaving(true);
    const snapshot = JSON.stringify(config);
    try {
      await api.put(`/api/events/${activeEventId}`, {
        title: config.title || 'My Invitation',
        slug: slug,
        event_type: eventType,
        config: config
      });
      setSavedSnapshot(snapshot);
      setToast({ message: 'Saved. Your guests now see these changes.', type: 'success' });
      refreshPreviewAfterSave(config);
      return true;
    } catch (err) {
      console.error('Failed to save event:', err);
      setToast({ message: 'Could not save. Check your connection and try again.', type: 'error' });
      return false;
    } finally {
      setSaving(false);
    }
  }, [activeEventId, saving, config, slug, eventType, refreshPreviewAfterSave]);

  // Ctrl/Cmd + S saves, like any editor
  const saveRef = useRef(handleSave);
  useEffect(() => { saveRef.current = handleSave; }, [handleSave]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') {
        e.preventDefault();
        saveRef.current();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  // Warn before closing the tab with unsaved work
  useEffect(() => {
    if (!dirty) return;
    const onBeforeUnload = (e: BeforeUnloadEvent) => { e.preventDefault(); };
    window.addEventListener('beforeunload', onBeforeUnload);
    return () => window.removeEventListener('beforeunload', onBeforeUnload);
  }, [dirty]);

  // Picking a section in the preview jumps the controls to it on large screens
  useEffect(() => useBuilderStore.subscribe((state, prev) => {
    if (state.selectedBlockId && state.selectedBlockId !== prev.selectedBlockId && !isPhoneLayout()) {
      setActiveTab('sections');
    }
  }), []);

  const handleBack = () => {
    if (dirty) setConfirmLeave(true);
    else navigate('/dashboard/invitations');
  };

  // The public page shows the saved version, so save first when there are changes
  const handleViewLive = async () => {
    const url = `/${slug}`;
    if (!dirty) {
      window.open(url, '_blank', 'noopener');
      return;
    }
    // Open the tab during the click so it isn't blocked as a pop-up, then point it at the page once saved
    const tab = window.open('about:blank', '_blank');
    const ok = await handleSave();
    if (ok && tab) tab.location.href = url;
    else tab?.close();
  };

  const openSheet = (tab: BuilderTab) => {
    setActiveTab(tab);
    setSheetOpen(true);
  };

  if (loading) {
    return <Loading message="Opening your editor" />;
  }

  if (error) {
    return (
      <div className="site min-h-[100dvh] flex flex-col items-center justify-center px-6 text-center">
        <Mandala className="w-24 h-24 text-gold/60" />
        <h1 className="display-md text-maroon-deep mt-8">Invitation not found</h1>
        <p className="text-ink-soft font-light max-w-md mt-4 leading-relaxed">{error}</p>
        <Link to="/dashboard/invitations" className="btn-royal mt-10">Back to your invitations</Link>
      </div>
    );
  }

  const selectedBlock = config.blocks.find((b) => b.id === selectedBlockId);

  const status = saving
    ? { text: 'Saving…', tone: 'text-ink-soft' }
    : dirty
      ? { text: 'Unsaved changes', tone: 'text-gold' }
      : { text: 'All changes saved', tone: 'text-ink-soft' };

  return (
    <ThemeProvider>
      <div className="site h-[100dvh] flex flex-col overflow-hidden !bg-parchment">
        {/* Top bar */}
        <header className="shrink-0 z-30 bg-ivory/95 backdrop-blur-xl border-b border-sandal pt-[env(safe-area-inset-top)]">
          <div className="h-16 flex items-center gap-2 sm:gap-4 px-2 sm:px-5">
            <button
              onClick={handleBack}
              aria-label="Back to your invitations"
              className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-ink-soft hover:text-maroon hover:bg-parchment transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <div className="min-w-0 flex-1">
              <h1 className="font-display text-xl sm:text-2xl text-maroon-deep leading-tight truncate">{config.title || 'Untitled invitation'}</h1>
              <p className={`flex items-center gap-1.5 text-[0.68rem] tracking-[0.12em] uppercase ${status.tone}`}>
                {dirty && !saving && <span className="w-1.5 h-1.5 rounded-full bg-gold" />}
                {!dirty && !saving && <Check className="w-3 h-3" />}
                {status.text}
              </p>
            </div>

            <button onClick={handleViewLive} className="hidden sm:inline-flex btn-outline !min-h-[2.6rem] !py-2 !px-4 !text-[0.66rem]">
              <ExternalLink className="w-3.5 h-3.5" />
              {dirty ? 'Save & view' : 'View live'}
            </button>
            <button
              onClick={() => handleSave()}
              disabled={saving || !dirty}
              className="btn-royal !min-h-[2.6rem] !py-2 !px-4 sm:!px-5 !text-[0.66rem]"
              title="Save (Ctrl+S)"
            >
              {saving ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Check className="w-3.5 h-3.5" />}
              {saving ? 'Saving' : dirty ? 'Save' : 'Saved'}
            </button>
          </div>
        </header>

        <div className="flex-1 min-h-0 flex">
          {/* Controls, large screens */}
          <aside className="hidden lg:flex w-[400px] shrink-0 flex-col bg-ivory border-r border-sandal">
            <BuilderPanel activeTab={activeTab} onTabChange={setActiveTab} />
          </aside>

          {/* Live invitation */}
          <div className="flex-1 min-w-0 relative">
            <div className="absolute inset-0 overflow-y-auto overflow-x-hidden pb-28 lg:pb-0" data-preview>
              <EventRenderer />
            </div>
            <p className="hidden lg:block absolute bottom-4 left-1/2 -translate-x-1/2 z-[220] pointer-events-none rounded-full bg-night/80 backdrop-blur px-4 py-2 text-[0.62rem] tracking-[0.18em] uppercase text-gold-pale">
              Click any section to edit it
            </p>
          </div>
        </div>

        {/* Phone: "edit this section" chip after tapping one in the preview */}
        {selectedBlock && !sheetOpen && (
          <div className="lg:hidden fixed inset-x-0 bottom-[calc(5.5rem+env(safe-area-inset-bottom))] z-[230] flex justify-center px-4 animate-rise">
            <div className="flex items-center gap-1 rounded-full bg-ivory border border-gold/50 shadow-[0_14px_30px_-10px_rgba(22,5,10,0.5)] pl-2 pr-1 py-1">
              <button onClick={() => openSheet('sections')} className="flex items-center gap-2 px-3 py-2 text-[0.7rem] tracking-[0.14em] uppercase text-maroon cursor-pointer">
                <PenLine className="w-4 h-4" />
                Edit {sectionMeta(selectedBlock.type).label}
              </button>
              <button onClick={() => setSelectedBlockId(null)} aria-label="Clear selection" className="w-9 h-9 rounded-full flex items-center justify-center text-ink-soft hover:bg-parchment cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* Phone dock */}
        <nav className="lg:hidden fixed inset-x-0 bottom-0 z-[240] px-3 pb-[max(0.6rem,env(safe-area-inset-bottom))]" aria-label="Editor">
          <div className="flex h-[68px] rounded-[26px] bg-royal-night border border-gold-light/20 shadow-[0_20px_40px_-12px_rgba(22,5,10,0.6)] px-1">
            {BUILDER_TABS.map((tab) => {
              const Icon = TAB_ICONS[tab.id];
              const active = sheetOpen && activeTab === tab.id;
              return (
                <button key={tab.id} onClick={() => openSheet(tab.id)} className="flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer">
                  <Icon className={`w-[22px] h-[22px] ${active ? 'text-gold-light' : 'text-ivory/55'}`} strokeWidth={1.6} />
                  <span className={`text-[0.6rem] tracking-[0.12em] uppercase ${active ? 'text-gold-pale' : 'text-ivory/55'}`}>{tab.label}</span>
                </button>
              );
            })}
            <button onClick={handleViewLive} className="flex-1 flex flex-col items-center justify-center gap-1 cursor-pointer">
              <Eye className="w-[22px] h-[22px] text-ivory/55" strokeWidth={1.6} />
              <span className="text-[0.6rem] tracking-[0.12em] uppercase text-ivory/55">View</span>
            </button>
          </div>
        </nav>

        {/* Phone sheet with the controls */}
        <div className={`lg:hidden fixed inset-0 z-[250] transition-opacity duration-300 ${sheetOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}>
          <div className="absolute inset-0 bg-night/40" onClick={() => setSheetOpen(false)} />
          <div
            className={`absolute inset-x-0 bottom-0 h-[80dvh] flex flex-col rounded-t-[28px] bg-ivory shadow-[0_-20px_50px_-20px_rgba(22,5,10,0.5)] transition-transform duration-300 ease-out pb-[env(safe-area-inset-bottom)] ${sheetOpen ? 'translate-y-0' : 'translate-y-full'}`}
            role="dialog"
            aria-modal="true"
            aria-label="Edit invitation"
          >
            <div className="shrink-0 relative flex items-center justify-between px-5 pt-5 pb-1">
              <span className="absolute left-1/2 top-2 -translate-x-1/2 w-10 h-1 rounded-full bg-sandal" aria-hidden="true" />
              <p className="eyebrow">Edit invitation</p>
              <button onClick={() => setSheetOpen(false)} aria-label="Close" className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center text-ink-soft hover:bg-parchment cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 min-h-0">
              <BuilderPanel activeTab={activeTab} onTabChange={setActiveTab} />
            </div>
          </div>
        </div>
      </div>

      <ConfirmationModal
        isOpen={confirmLeave}
        onClose={() => setConfirmLeave(false)}
        onConfirm={() => navigate('/dashboard/invitations')}
        title="Leave without saving?"
        message="You have changes that haven't been saved. If you leave now, they will be lost."
        confirmText="Discard & leave"
        cancelText="Keep editing"
      />

      {toast && (
        <Portal>
          <div role="status" className={`site fixed top-[calc(4.75rem+env(safe-area-inset-top))] inset-x-4 sm:left-auto sm:right-5 sm:w-auto z-[400] flex items-center gap-3 rounded-2xl px-5 py-3.5 shadow-2xl text-sm border animate-rise ${
            toast.type === 'success' ? '!bg-maroon-deep !text-ivory border-gold-light/40' : '!bg-[#FBEDEA] !text-kumkum border-kumkum/30'
          }`}>
            {toast.type === 'success' ? <Check className="w-4 h-4 text-gold-light shrink-0" /> : <X className="w-4 h-4 shrink-0" />}
            {toast.message}
          </div>
        </Portal>
      )}
    </ThemeProvider>
  );
}
