import { useEffect, useRef, useState } from 'react';
import { Play, Pause, Check, Link2, Loader2, CircleAlert } from 'lucide-react';
import { SONG_LIBRARY, findLibrarySong } from '../../core/songLibrary';
import { resolveAudioUrl } from '../../core/ThemeDefaults';

type LinkStatus = 'idle' | 'checking' | 'ok' | 'bad';

interface SongPickerProps {
  value?: string;
  onChange: (url: string) => void;
}

// A span, not a button: it sits inside the song row, which is itself a button
const PreviewButton = ({ playing, loading, onToggle }: { playing: boolean; loading: boolean; onToggle: () => void }) => (
  <span
    role="button"
    tabIndex={0}
    onClick={(e) => { e.stopPropagation(); onToggle(); }}
    onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); e.stopPropagation(); onToggle(); } }}
    aria-label={playing ? 'Pause preview' : 'Play preview'}
    className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center transition-colors ${
      playing ? 'bg-maroon text-gold-pale' : 'bg-parchment text-maroon hover:bg-sandal'
    }`}
  >
    {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : playing ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 ml-0.5" />}
  </span>
);

/** Choose one of the built-in songs, or paste a link to your own. */
export const SongPicker = ({ value, onChange }: SongPickerProps) => {
  const resolved = resolveAudioUrl(value);
  const librarySong = findLibrarySong(resolved);
  const [customMode, setCustomMode] = useState(() => !!value && !librarySong);
  const [customUrl, setCustomUrl] = useState(() => (!librarySong && value) || '');
  const [linkStatus, setLinkStatus] = useState<LinkStatus>('idle');

  // One shared player for previews, so only one song plays at a time
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [loadingPreview, setLoadingPreview] = useState<string | null>(null);

  useEffect(() => () => audioRef.current?.pause(), []);

  const togglePreview = (key: string, url: string) => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
      audioRef.current.onended = () => setPlaying(null);
    }
    const audio = audioRef.current;
    if (playing === key) {
      audio.pause();
      setPlaying(null);
      return;
    }
    audio.pause();
    audio.src = url;
    setLoadingPreview(key);
    audio.play()
      .then(() => setPlaying(key))
      .catch(() => setPlaying(null))
      .finally(() => setLoadingPreview(null));
  };

  // Check that a pasted link actually plays before guests ever open the invitation
  useEffect(() => {
    if (!customMode || !customUrl.trim()) return;
    let cancelled = false;
    const probe = new Audio();
    const timer = setTimeout(() => {
      setLinkStatus('checking');
      probe.preload = 'metadata';
      probe.onloadedmetadata = () => { if (!cancelled) setLinkStatus('ok'); };
      probe.onerror = () => { if (!cancelled) setLinkStatus('bad'); };
      probe.src = customUrl.trim();
    }, 500);
    return () => {
      cancelled = true;
      clearTimeout(timer);
      probe.removeAttribute('src');
    };
  }, [customMode, customUrl]);

  const chooseLibrary = (url: string) => {
    setCustomMode(false);
    onChange(url);
  };


  return (
    <div className="space-y-2" role="radiogroup" aria-label="Song">
      {SONG_LIBRARY.map((song) => {
        const selected = !customMode && librarySong?.id === song.id;
        return (
          <button
            key={song.id}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => chooseLibrary(song.url)}
            className={`w-full flex items-center gap-3 p-2.5 pr-4 rounded-2xl border text-left transition-colors cursor-pointer ${
              selected ? 'border-maroon bg-parchment' : 'border-sandal bg-[#FFFDF8] hover:border-gold'
            }`}
          >
            <PreviewButton playing={playing === song.id} loading={loadingPreview === song.id} onToggle={() => togglePreview(song.id, song.url)} />
            <span className="flex-1 min-w-0">
              <span className="block text-sm text-ink truncate">{song.title}</span>
              <span className="block text-xs text-ink-soft truncate">{song.mood}</span>
            </span>
            {/* Equaliser while this song previews, otherwise the selection mark */}
            {playing === song.id ? (
              <span className="flex items-end gap-0.5 h-4" aria-hidden="true">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="w-1 h-full rounded-full bg-gold origin-bottom animate-[eq_0.9s_ease-in-out_infinite]" style={{ animationDelay: `${i * 150}ms` }} />
                ))}
              </span>
            ) : (
              <span className={`w-5 h-5 shrink-0 rounded-full border flex items-center justify-center ${selected ? 'bg-maroon border-maroon text-ivory' : 'border-sandal'}`}>
                {selected && <Check className="w-3 h-3" />}
              </span>
            )}
          </button>
        );
      })}

      {/* Your own song */}
      <div className={`rounded-2xl border transition-colors ${customMode ? 'border-maroon bg-parchment' : 'border-sandal bg-[#FFFDF8]'}`}>
        <button
          type="button"
          role="radio"
          aria-checked={customMode}
          onClick={() => {
            setCustomMode(true);
            if (customUrl.trim()) onChange(customUrl.trim());
          }}
          className="w-full flex items-center gap-3 p-2.5 pr-4 text-left cursor-pointer"
        >
          <span className="w-10 h-10 shrink-0 rounded-full bg-parchment flex items-center justify-center text-maroon">
            <Link2 className="w-4 h-4" />
          </span>
          <span className="flex-1 min-w-0">
            <span className="block text-sm text-ink">Your own song</span>
            <span className="block text-xs text-ink-soft">Paste a link to an MP3</span>
          </span>
          <span className={`w-5 h-5 shrink-0 rounded-full border flex items-center justify-center ${customMode ? 'bg-maroon border-maroon text-ivory' : 'border-sandal'}`}>
            {customMode && <Check className="w-3 h-3" />}
          </span>
        </button>

        {customMode && (
          <div className="px-3 pb-3 space-y-2">
            <div className="flex gap-2">
              <input
                type="url"
                inputMode="url"
                value={customUrl}
                autoFocus={!customUrl}
                onChange={(e) => {
                  setCustomUrl(e.target.value);
                  if (!e.target.value.trim()) setLinkStatus('idle');
                  if (e.target.value.trim()) onChange(e.target.value.trim());
                }}
                placeholder="https://…/our-song.mp3"
                aria-label="Link to your song"
                className="field flex-1 min-w-0"
              />
              {linkStatus === 'ok' && <PreviewButton playing={playing === 'custom'} loading={loadingPreview === 'custom'} onToggle={() => togglePreview('custom', customUrl.trim())} />}
            </div>
            {linkStatus === 'checking' && (
              <p className="flex items-center gap-1.5 text-xs text-ink-soft"><Loader2 className="w-3.5 h-3.5 animate-spin" /> Checking the link…</p>
            )}
            {linkStatus === 'ok' && (
              <p className="flex items-center gap-1.5 text-xs text-[#2F6B3A]"><Check className="w-3.5 h-3.5" /> This link plays. Your guests will hear it.</p>
            )}
            {linkStatus === 'bad' && (
              <p className="flex items-start gap-1.5 text-xs text-kumkum">
                <CircleAlert className="w-3.5 h-3.5 mt-px shrink-0" />
                This link doesn't play. Use a direct link to an audio file, not a YouTube or Spotify page.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
