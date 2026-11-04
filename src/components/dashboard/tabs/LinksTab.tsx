import { useEffect, useRef, useState } from 'react';
import { Copy, QrCode, Check, Share2, X, Download, Users } from 'lucide-react';
import api from '../../../services/api';
import { Loading } from '../../ui/Loading';
import { Mandala } from '../../ui/Ornaments';
import { Portal } from '../../ui/Portal';
import { QrInvitationCard, type QrInvitationCardHandle } from '../../ui/QrInvitationCard';
import PersonalLinksSheet from '../PersonalLinksSheet';
import { refreshLinkPreview } from '../../../core/linkPreview';
import { invitationShareLink } from '../../../core/guestLinks';

interface Event {
  id: string;
  title: string;
  slug: string;
  event_type: string;
  config?: any;
}

export default function LinksTab() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [qrEvent, setQrEvent] = useState<Event | null>(null);
  const [linksEvent, setLinksEvent] = useState<Event | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const fetchEvents = async () => {
    setLoading(true);
    try {
      const response = await api.get('/api/events/');
      setEvents(response.data);
      // Older invitations may not have a link-preview image yet; make them one by one in the background
      for (const event of response.data as Event[]) {
        try {
          const config = await refreshLinkPreview(event);
          if (config) setEvents((list) => list.map((e) => (e.id === event.id ? { ...e, config } : e)));
        } catch (err) {
          console.warn('Link preview not updated:', err);
        }
      }
    } catch (err) {
      console.error('Failed to fetch events:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(null), 3000);
    return () => clearTimeout(timer);
  }, [toast]);

  const handleCopy = (slug: string, id: string) => {
    const url = invitationShareLink(slug);
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const cardRef = useRef<QrInvitationCardHandle>(null);
  const cardFileName = (event: Event) => `${event.slug}-invitation-qr.png`;

  const downloadCard = async (event: Event) => {
    const blob = await cardRef.current?.toBlob();
    if (!blob) return;
    const href = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.download = cardFileName(event);
    link.href = href;
    link.click();
    setTimeout(() => URL.revokeObjectURL(href), 1000);
  };

  // Phones can hand the image straight to WhatsApp and other apps
  const canShareFiles = typeof navigator !== 'undefined' && !!navigator.canShare
    && navigator.canShare({ files: [new File([''], 'card.png', { type: 'image/png' })] });

  const shareCard = async (event: Event) => {
    const blob = await cardRef.current?.toBlob();
    if (!blob) return;
    const file = new File([blob], cardFileName(event), { type: 'image/png' });
    try {
      await navigator.share({
        files: [file],
        title: event.title,
        text: `You are cordially invited: ${event.title}\n${invitationShareLink(event.slug)}`,
      });
    } catch (err) {
      // Dismissing the share sheet also lands here
      console.error('Error sharing card:', err);
    }
  };

  const handleShare = async (event: Event) => {
    const url = invitationShareLink(event.slug);
    const shareData = {
      title: event.title,
      text: `You are cordially invited: ${event.title}`,
      url: url,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Error sharing:', err);
      }
    } else {
      // Fallback: Copy to clipboard and notify
      handleCopy(event.slug, event.id);
      setToast('Link copied. Paste it into WhatsApp or any message.');
    }
  };

  if (loading) {
    return <Loading message="Preparing your links" fullScreen={false} />;
  }

  return (
    <div className="animate-rise">
      <div>
        <p className="eyebrow">Send to your guests</p>
        <h2 className="display-md text-maroon-deep mt-2">Share</h2>
        <p className="text-ink-soft font-light mt-2">Copy a link, share it directly, or print a QR code on your physical cards.</p>
      </div>

      {events.length === 0 ? (
        <div className="panel frame-gold mt-10 px-8 py-16 text-center">
          <Mandala className="w-20 h-20 mx-auto text-gold/60" />
          <p className="font-display text-2xl text-maroon mt-6">Nothing to share yet</p>
          <p className="text-ink-soft font-light mt-2">Create an invitation and its link will appear here.</p>
        </div>
      ) : (
        <ul className="panel divide-y divide-sandal mt-10">
          {events.map((event) => {
            const url = `${window.location.host}/${event.slug}`;
            const copied = copiedId === event.id;
            return (
              <li key={event.id} className="flex flex-col md:flex-row md:items-center gap-4 px-5 py-5">
                <div className="flex-1 min-w-0">
                  <p className="font-display text-xl text-ink truncate">{event.title}</p>
                  <a href={`/${event.slug}`} target="_blank" rel="noreferrer" className="text-sm text-maroon hover:underline underline-offset-4 truncate block">
                    {url}
                  </a>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    onClick={() => handleCopy(event.slug, event.id)}
                    className={`btn-outline !px-4 !py-2.5 !text-[0.66rem] ${copied ? '!bg-maroon !text-ivory !border-maroon' : ''}`}
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Copied' : 'Copy link'}
                  </button>
                  <button
                    onClick={() => handleShare(event)}
                    className="w-11 h-11 rounded-full flex items-center justify-center border border-sandal text-ink-soft hover:text-maroon hover:border-gold transition-colors cursor-pointer"
                    aria-label={`Share ${event.title}`}
                    title="Share"
                  >
                    <Share2 className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={() => setQrEvent(event)}
                    className="w-11 h-11 rounded-full flex items-center justify-center border border-sandal text-ink-soft hover:text-maroon hover:border-gold transition-colors cursor-pointer"
                    aria-label={`QR code for ${event.title}`}
                    title="QR code"
                  >
                    <QrCode className="w-4 h-4" strokeWidth={1.5} />
                  </button>
                  <button
                    onClick={() => setLinksEvent(event)}
                    className="btn-royal !px-4 !py-2.5 !min-h-[2.75rem] !text-[0.66rem]"
                  >
                    <Users className="w-3.5 h-3.5" />
                    Personal links
                    {(event.config?.guestList?.length ?? 0) > 0 && (
                      <span className="ml-0.5 rounded-full bg-gold-light/30 px-1.5 text-[0.62rem]">{event.config.guestList.length}</span>
                    )}
                  </button>
                </div>
              </li>
            );
          })}
        </ul>
      )}

      {linksEvent && (
        <PersonalLinksSheet
          event={linksEvent}
          onClose={() => setLinksEvent(null)}
          onSaved={(updated) => {
            setEvents((list) => list.map((e) => (e.id === updated.id ? { ...e, ...updated } : e)));
            setLinksEvent((current) => (current ? { ...current, ...updated } : current));
          }}
        />
      )}

      {/* QR card: a sheet from the bottom on phones, a centred dialog on larger screens */}
      {qrEvent && (
        <Portal>
          <div className="site fixed inset-0 z-[300] flex items-end sm:items-center justify-center sm:p-6 !bg-transparent" role="dialog" aria-modal="true" aria-label={`QR card for ${qrEvent.title}`}>
            <div className="absolute inset-0 bg-night/75 backdrop-blur-sm" onClick={() => setQrEvent(null)} />
            <div className="relative w-full sm:max-w-3xl max-h-[94dvh] overflow-y-auto overscroll-contain bg-ivory rounded-t-[28px] sm:rounded-[28px] shadow-2xl animate-rise">
              <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-5 sm:px-8 pt-4 pb-3 bg-ivory/95 backdrop-blur-md">
                <span className="sm:hidden absolute left-1/2 top-2 -translate-x-1/2 w-10 h-1 rounded-full bg-sandal" aria-hidden="true" />
                <div className="min-w-0 pt-2">
                  <p className="eyebrow">QR invitation card</p>
                  <h3 className="font-display text-2xl sm:text-3xl text-maroon-deep truncate">{qrEvent.title}</h3>
                </div>
                <button
                  onClick={() => setQrEvent(null)}
                  aria-label="Close"
                  className="w-11 h-11 shrink-0 rounded-full flex items-center justify-center text-ink-soft hover:text-maroon hover:bg-parchment transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-5 sm:px-8 pb-[max(1.5rem,env(safe-area-inset-bottom))] sm:pb-8 grid sm:grid-cols-[minmax(0,300px)_1fr] gap-6 sm:gap-8 items-center">
                <QrInvitationCard
                  ref={cardRef}
                  // Printed codes point straight at the invitation: no extra hop, and no dependence on the share page's address
                  url={`${window.location.origin}/${qrEvent.slug}`}
                  title={qrEvent.title}
                  themeId={qrEvent.config?.theme?.id}
                  eventType={qrEvent.event_type}
                  className="w-[min(72vw,300px)] mx-auto"
                />

                <div>
                  <p className="text-ink-soft font-light leading-relaxed">
                    Styled after your invitation's theme. Print it on your physical cards, or send it on WhatsApp so guests can scan it from another screen.
                  </p>
                  <ul className="mt-5 space-y-2 text-sm text-ink-soft">
                    <li className="flex gap-2"><span className="text-gold">✦</span> 1200 × 1800 px, sharp at 4 × 6 inches</li>
                    <li className="flex gap-2"><span className="text-gold">✦</span> Opens <span className="text-maroon break-all">{window.location.host}/{qrEvent.slug}</span></li>
                  </ul>
                  <div className="mt-7 flex flex-col gap-3">
                    <button onClick={() => downloadCard(qrEvent)} className="btn-royal w-full">
                      <Download className="w-4 h-4" />
                      Download card
                    </button>
                    {canShareFiles && (
                      <button onClick={() => shareCard(qrEvent)} className="btn-outline w-full">
                        <Share2 className="w-4 h-4" />
                        Share card
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Portal>
      )}

      {toast && (
        <Portal>
          <div role="status" className="fixed bottom-28 inset-x-4 md:bottom-8 md:left-auto md:right-8 z-[310] rounded-2xl px-6 py-4 bg-maroon-deep text-ivory border border-gold-light/40 shadow-2xl text-sm font-body">
            {toast}
          </div>
        </Portal>
      )}
    </div>
  );
}
