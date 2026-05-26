import React, { useEffect, useState } from 'react';
import { Link as LinkIcon, Copy, ExternalLink, QrCode, CheckCircle2, Globe, Share2, X, Download } from 'lucide-react';
import api from '../../../services/api';
import { Loading } from '../../ui/Loading';
import { QRCodeSVG } from 'qrcode.react';

interface Event {
  id: string;
  title: string;
  slug: string;
  event_type: string;
}

export default function LinksTab() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [qrEvent, setQrEvent] = useState<Event | null>(null);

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

  const handleCopy = (slug: string, id: string) => {
    const url = `${window.location.origin}/${slug}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const downloadQR = (slug: string) => {
    const svg = document.getElementById('qr-code-svg');
    if (!svg) return;
    
    const svgData = new XMLSerializer().serializeToString(svg);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();
    
    img.onload = () => {
      canvas.width = img.width + 40;
      canvas.height = img.height + 40;
      if (ctx) {
        ctx.fillStyle = 'white';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, 20, 20);
        const pngFile = canvas.toDataURL('image/png');
        const downloadLink = document.createElement('a');
        downloadLink.download = `QR-${slug}.png`;
        downloadLink.href = pngFile;
        downloadLink.click();
      }
    };
    img.src = 'data:image/svg+xml;base64,' + btoa(svgData);
  };

  const handleShare = async (event?: Event) => {
    const targetEvent = event || events[0];
    if (!targetEvent) return;

    const url = `${window.location.origin}/${targetEvent.slug}`;
    const shareData = {
      title: targetEvent.title,
      text: `Check out our digital invitation for ${targetEvent.title}!`,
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
      handleCopy(targetEvent.slug, targetEvent.id);
      setToast({ message: 'Link copied! Share it on your favorite social apps.', type: 'success' });
    }
  };

  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  if (loading) {
    return <Loading message="Preparing your shareable links..." fullScreen={false} />;
  }

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-10">
        <h2 className="text-3xl font-black text-slate-900">Your Public Links</h2>
        <p className="text-slate-500 mt-1 font-medium text-lg">Share your invitations with the world.</p>
      </div>

      <div className="grid grid-cols-1 gap-6">
        {events.length === 0 ? (
          <div className="bg-white rounded-[40px] border border-slate-50 p-12 text-center flex flex-col items-center">
            <Globe className="w-12 h-12 text-slate-200 mb-4" />
            <p className="text-slate-400 font-medium">No active links found. Create an invitation to get started.</p>
          </div>
        ) : (
          events.map((event) => (
            <div key={event.id} className="bg-white rounded-[32px] border border-slate-50 p-6 flex flex-col md:flex-row items-center gap-6 hover:shadow-xl transition-all duration-300">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-indigo-600 shrink-0">
                <LinkIcon className="w-8 h-8" />
              </div>
              
              <div className="flex-1 text-center md:text-left min-w-0">
                <h3 className="text-xl font-black text-slate-900 truncate">{event.title}</h3>
                <p className="text-indigo-600 font-mono font-bold text-sm tracking-tight truncate mt-1">
                  {window.location.origin}/{event.slug}
                </p>
              </div>

              <div className="flex items-center gap-3 shrink-0">
                <button 
                  onClick={() => handleCopy(event.slug, event.id)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-2xl font-black text-sm transition-all cursor-pointer ${
                    copiedId === event.id 
                    ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' 
                    : 'bg-slate-50 text-slate-900 hover:bg-slate-100'
                  }`}
                >
                  {copiedId === event.id ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copiedId === event.id ? 'Copied!' : 'Copy Link'}
                </button>
                
                <button 
                  onClick={() => handleShare(event)}
                  className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl hover:bg-indigo-100 transition-all cursor-pointer"
                  title="Share"
                >
                  <Share2 className="w-5 h-5" />
                </button>

                <button 
                  onClick={() => setQrEvent(event)}
                  className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-slate-900 transition-all group cursor-pointer" 
                  title="Generate QR Code"
                >
                  <QrCode className="w-6 h-6 group-hover:scale-110 transition-transform" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* QR Code Modal */}
      {qrEvent && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setQrEvent(null)}></div>
          <div className="relative bg-white rounded-[40px] p-10 w-full max-w-md shadow-2xl animate-in zoom-in-95 duration-300">
            <button 
              onClick={() => setQrEvent(null)}
              className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 transition-all"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="text-center mb-8">
              <h3 className="text-2xl font-black text-slate-900 mb-2">QR Invitation</h3>
              <p className="text-slate-500 font-medium">{qrEvent.title}</p>
            </div>

            <div className="bg-slate-50 p-8 rounded-[32px] flex flex-col items-center justify-center mb-8 border border-slate-100 shadow-inner">
               <div className="p-4 bg-white rounded-2xl shadow-xl">
                 <QRCodeSVG 
                    id="qr-code-svg"
                    value={`${window.location.origin}/${qrEvent.slug}`} 
                    size={200}
                    level="H"
                    includeMargin={false}
                 />
               </div>
               <p className="mt-6 text-[10px] font-black text-indigo-600 uppercase tracking-[0.2em]">{window.location.origin}/{qrEvent.slug}</p>
            </div>

            <button 
              onClick={() => downloadQR(qrEvent.slug)}
              className="w-full flex items-center justify-center gap-3 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
            >
              <Download className="w-5 h-5" />
              Download QR Code
            </button>
            <p className="text-center text-slate-400 text-xs mt-6 font-medium">Download and print this on your physical cards!</p>
          </div>
        </div>
      )}
      
      {/* Promotion/Tips section */}
      <div className="mt-12 bg-gradient-to-br from-indigo-600 to-indigo-900 rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-[-20%] right-[-10%] w-64 h-64 bg-white/10 rounded-full blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h3 className="text-3xl font-black mb-4">Sharing is Caring</h3>
            <p className="text-indigo-100 text-lg font-medium leading-relaxed max-w-xl">
              Did you know you can share your links directly on WhatsApp, Instagram, and Facebook? 
              Your guests will experience a seamless, premium transition with our custom digital envelopes.
            </p>
          </div>
          <button 
            onClick={() => handleShare()}
            className="px-8 py-4 bg-white text-indigo-600 rounded-2xl font-black shadow-xl hover:scale-105 transition-all flex items-center gap-2"
          >
            <Share2 className="w-5 h-5" />
            Share Options
          </button>
        </div>
      </div>

      {toast && (
        <div className="fixed bottom-10 right-10 z-[110] flex items-center gap-3 px-6 py-4 bg-emerald-600 text-white rounded-2xl shadow-2xl animate-in slide-in-from-right-10 duration-500">
          <CheckCircle2 className="w-5 h-5" />
          <span className="font-bold text-sm tracking-wide">{toast.message}</span>
        </div>
      )}
    </div>
  );
}
