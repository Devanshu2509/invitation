import { useEffect, useId, useRef, useState } from 'react';
import { Plus, Trash2, ChevronDown, Image as ImageIcon, Upload, Loader2 } from 'lucide-react';
import { uploadImage, uploadErrorMessage } from '../../core/imageUpload';
import { fieldLabel, isColorKey, isImageKey, isLongText, isUrlKey } from './labels';

/** Grows with its content so longer text never hides behind a scrollbar. */
const AutoTextarea = ({ value, onChange, id, placeholder }: { value: string; onChange: (v: string) => void; id: string; placeholder?: string }) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight + 2}px`;
  }, [value]);
  return (
    <textarea
      ref={ref}
      id={id}
      rows={3}
      value={value}
      placeholder={placeholder}
      onChange={(e) => onChange(e.target.value)}
      className="field resize-none leading-relaxed"
    />
  );
};

export const TextField = ({ label, value, onChange, multiline = false, placeholder, hint }: {
  label: string; value: string; onChange: (v: string) => void; multiline?: boolean; placeholder?: string; hint?: string;
}) => {
  const id = useId();
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      {multiline ? (
        <AutoTextarea id={id} value={value} onChange={onChange} placeholder={placeholder} />
      ) : (
        <input id={id} type="text" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} className="field" />
      )}
      {hint && <p className="text-xs text-ink-soft/80 mt-1.5">{hint}</p>}
    </div>
  );
};

const youtubeThumbnail = (url: string) => {
  try {
    if (url.includes('youtu.be/')) return `https://img.youtube.com/vi/${url.split('youtu.be/')[1].split('?')[0]}/hqdefault.jpg`;
    if (url.includes('youtube.com')) {
      const id = new URL(url).searchParams.get('v');
      return id ? `https://img.youtube.com/vi/${id}/hqdefault.jpg` : null;
    }
  } catch {
    return null;
  }
  return null;
};

/** A photo: upload from the device (camera or gallery on phones), or paste a link. */
const PhotoField = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => {
  const id = useId();
  const fileRef = useRef<HTMLInputElement>(null);
  const [broken, setBroken] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [showLink, setShowLink] = useState(false);

  const handleFile = async (file?: File) => {
    if (!file) return;
    setError(null);
    setProgress(0);
    try {
      onChange(await uploadImage(file, setProgress));
      setBroken(false);
    } catch (err) {
      setError(uploadErrorMessage(err));
    } finally {
      setProgress(null);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const uploading = progress !== null;

  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex gap-3 items-center">
        <button
          type="button"
          onClick={() => fileRef.current?.click()}
          disabled={uploading}
          aria-label={value ? `Change ${label.toLowerCase()}` : `Upload ${label.toLowerCase()}`}
          className="relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden border border-sandal bg-parchment flex items-center justify-center cursor-pointer group"
        >
          {value && !broken ? (
            <img src={value} alt="" className="w-full h-full object-cover" onError={() => setBroken(true)} onLoad={() => setBroken(false)} />
          ) : (
            <ImageIcon className="w-6 h-6 text-ink-soft/50" />
          )}
          {uploading && (
            <span className="absolute inset-0 bg-night/60 flex flex-col items-center justify-center text-ivory text-xs">
              <Loader2 className="w-5 h-5 animate-spin mb-1" />
              {progress}%
            </span>
          )}
        </button>
        <div className="flex-1 min-w-0 space-y-2">
          <button type="button" onClick={() => fileRef.current?.click()} disabled={uploading} className="btn-outline w-full !min-h-[2.75rem] !py-2 !text-[0.66rem]">
            <Upload className="w-3.5 h-3.5" />
            {uploading ? 'Uploading…' : value ? 'Change photo' : 'Upload photo'}
          </button>
          <div className="flex items-center justify-between gap-2">
            <button type="button" onClick={() => setShowLink(!showLink)} className="text-xs text-ink-soft hover:text-maroon underline underline-offset-4 decoration-sandal cursor-pointer">
              {showLink ? 'Hide link' : 'or paste a link'}
            </button>
            {value && !uploading && (
              <button type="button" onClick={() => onChange('')} className="text-xs text-ink-soft hover:text-kumkum cursor-pointer">Remove</button>
            )}
          </div>
        </div>
      </div>
      <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => handleFile(e.target.files?.[0])} />
      {showLink && (
        <input
          id={id}
          type="url"
          inputMode="url"
          value={value}
          placeholder="https://…/photo.jpg"
          aria-label={`${label} link`}
          onChange={(e) => onChange(e.target.value)}
          className="field mt-3"
        />
      )}
      {error && <p className="mt-2 text-xs text-kumkum">{error}</p>}
    </div>
  );
};

/** A link field with a live thumbnail for photos and YouTube videos. */
export const MediaField = ({ label, value, onChange, kind }: {
  label: string; value: string; onChange: (v: string) => void; kind: 'image' | 'link';
}) => {
  const id = useId();
  const [broken, setBroken] = useState(false);
  if (kind === 'image') return <PhotoField label={label} value={value} onChange={onChange} />;
  const thumb = youtubeThumbnail(value);
  return (
    <div>
      <label htmlFor={id} className="field-label">{label}</label>
      <div className="flex gap-3 items-start">
        {thumb && (
          <div className="w-14 h-14 shrink-0 rounded-xl overflow-hidden border border-sandal bg-parchment flex items-center justify-center">
            {thumb && !broken ? (
              <img src={thumb} alt="" className="w-full h-full object-cover" onError={() => setBroken(true)} onLoad={() => setBroken(false)} />
            ) : (
              <ImageIcon className="w-5 h-5 text-ink-soft/50" />
            )}
          </div>
        )}
        <input
          id={id}
          type="url"
          inputMode="url"
          value={value}
          placeholder="Paste a link"
          onChange={(e) => onChange(e.target.value)}
          className="field flex-1 min-w-0"
        />
      </div>
    </div>
  );
};

/** A colour swatch; tapping it opens the device's colour picker. */
export const ColorField = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => {
  const id = useId();
  return (
    <label htmlFor={id} className="flex items-center gap-3 p-2.5 pr-4 rounded-2xl border border-sandal bg-[#FFFDF8] hover:border-gold transition-colors cursor-pointer">
      <span className="relative w-10 h-10 rounded-xl shrink-0 shadow-inner ring-1 ring-black/10 overflow-hidden" style={{ background: value }}>
        <input id={id} type="color" value={value} onChange={(e) => onChange(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
      </span>
      <span className="min-w-0">
        <span className="block text-sm text-ink">{label}</span>
        <span className="block text-[0.7rem] uppercase tracking-wider text-ink-soft font-mono">{value}</span>
      </span>
    </label>
  );
};

export const Toggle = ({ label, checked, onChange, hint }: { label: string; checked: boolean; onChange: (v: boolean) => void; hint?: string }) => (
  <button
    type="button"
    role="switch"
    aria-checked={checked}
    onClick={() => onChange(!checked)}
    className="w-full flex items-center justify-between gap-4 p-4 rounded-2xl border border-sandal bg-[#FFFDF8] text-left cursor-pointer"
  >
    <span>
      <span className="block text-sm text-ink">{label}</span>
      {hint && <span className="block text-xs text-ink-soft mt-0.5">{hint}</span>}
    </span>
    <span className={`relative w-12 h-7 shrink-0 rounded-full transition-colors ${checked ? 'bg-maroon' : 'bg-sandal'}`}>
      <span className={`absolute top-1 w-5 h-5 rounded-full bg-ivory shadow transition-all ${checked ? 'left-6' : 'left-1'}`} />
    </span>
  </button>
);

const itemTitle = (item: unknown, index: number, singular: string) => {
  if (item && typeof item === 'object') {
    const obj = item as Record<string, unknown>;
    const name = obj.title || obj.name || obj.label;
    if (typeof name === 'string' && name.trim()) return name;
  }
  return `${singular} ${index + 1}`;
};

const SINGULAR: Record<string, string> = { items: 'Ceremony', images: 'Photo' };

/** Edits a list prop: ceremonies (objects) or photos (links). */
export const ListField = ({ propKey, value, onChange }: { propKey: string; value: unknown[]; onChange: (v: unknown[]) => void }) => {
  const singular = SINGULAR[propKey] || 'Item';
  const isObjectList = value.length > 0 ? typeof value[0] === 'object' : propKey === 'items';
  // Every field any item has, so an older ceremony still shows fields added later (e.g. dress code)
  const itemKeys = isObjectList ? [...new Set(value.flatMap((v) => Object.keys((v || {}) as object)))] : [];
  const [open, setOpen] = useState<number | null>(null);

  const add = () => {
    const blank = isObjectList
      ? Object.fromEntries((itemKeys.length ? itemKeys : ['title']).map((k) => [k, k === 'id' ? `item_${Date.now()}` : '']))
      : '';
    onChange([...value, blank]);
    setOpen(value.length);
  };
  const update = (index: number, next: unknown) => onChange(value.map((v, i) => (i === index ? next : v)));
  const remove = (index: number) => {
    onChange(value.filter((_, i) => i !== index));
    setOpen(null);
  };

  // Photo lists: pick several photos at once; each is shrunk and uploaded in turn
  const photosRef = useRef<HTMLInputElement>(null);
  const [batch, setBatch] = useState<{ done: number; total: number } | null>(null);
  const [photoError, setPhotoError] = useState<string | null>(null);

  const addPhotos = async (files: FileList | null) => {
    const picked = Array.from(files || []);
    if (picked.length === 0) return;
    setPhotoError(null);
    const urls: string[] = [];
    for (let i = 0; i < picked.length; i++) {
      setBatch({ done: i, total: picked.length });
      try {
        urls.push(await uploadImage(picked[i]));
      } catch (err) {
        setPhotoError(uploadErrorMessage(err));
      }
    }
    if (urls.length) onChange([...value, ...urls]);
    setBatch(null);
    if (photosRef.current) photosRef.current.value = '';
  };

  return (
    <div>
      <p className="field-label">{fieldLabel(propKey)}</p>
      {photoError && <p className="mb-2 text-xs text-kumkum">{photoError}</p>}

      {!isObjectList ? (
        <div className="grid grid-cols-3 gap-2">
          {value.map((src, i) => (
            <div key={i} className="group relative aspect-square rounded-xl overflow-hidden border border-sandal bg-parchment">
              {typeof src === 'string' && src && <img src={src} alt="" className="w-full h-full object-cover" />}
              <button
                type="button"
                onClick={() => remove(i)}
                aria-label={`Remove photo ${i + 1}`}
                className="absolute top-1.5 right-1.5 w-8 h-8 rounded-full bg-night/70 text-ivory flex items-center justify-center cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
              <input
                type="url"
                value={String(src)}
                onChange={(e) => update(i, e.target.value)}
                aria-label={`Photo ${i + 1} link`}
                placeholder="Photo link"
                className="absolute inset-x-1.5 bottom-1.5 rounded-lg bg-ivory/95 px-2 py-1.5 text-[16px] sm:text-xs text-ink outline-none focus:ring-2 focus:ring-gold"
              />
            </div>
          ))}
          {batch ? (
            <div className="aspect-square rounded-xl border border-gold/50 bg-parchment flex flex-col items-center justify-center gap-1 text-maroon" role="status">
              <Loader2 className="w-5 h-5 animate-spin" />
              <span className="text-[0.62rem] tracking-[0.12em] uppercase">{batch.done + 1} of {batch.total}</span>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => photosRef.current?.click()}
              className="aspect-square rounded-xl border-2 border-dashed border-gold/50 text-gold hover:bg-parchment flex flex-col items-center justify-center gap-1 cursor-pointer"
            >
              <Upload className="w-5 h-5" />
              <span className="text-[0.62rem] tracking-[0.16em] uppercase">Add photos</span>
            </button>
          )}
          <input ref={photosRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => addPhotos(e.target.files)} />
        </div>
      ) : (
        <div className="space-y-2">
          {value.map((item, i) => {
            const obj = (item || {}) as Record<string, unknown>;
            const expanded = open === i;
            return (
              <div key={(obj.id as string) || i} className={`rounded-2xl border transition-colors ${expanded ? 'border-gold bg-[#FFFDF8]' : 'border-sandal bg-[#FFFDF8]'}`}>
                <button type="button" onClick={() => setOpen(expanded ? null : i)} className="w-full flex items-center gap-3 px-4 py-3.5 text-left cursor-pointer">
                  <span className="w-7 h-7 shrink-0 rounded-full bg-parchment text-maroon font-display text-sm flex items-center justify-center">{i + 1}</span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm text-ink truncate">{itemTitle(item, i, singular)}</span>
                    {typeof obj.time === 'string' && obj.time && (
                      <span className="block text-xs text-ink-soft truncate">{[obj.date, obj.time, obj.venueName].filter(Boolean).join(' · ')}</span>
                    )}
                  </span>
                  <ChevronDown className={`w-4 h-4 text-ink-soft transition-transform ${expanded ? 'rotate-180' : ''}`} />
                </button>
                {expanded && (
                  <div className="px-4 pb-4 space-y-4 border-t border-sandal pt-4">
                    {itemKeys.map((k) => {
                      const v = obj[k] ?? '';
                      if (k === 'id' || typeof v !== 'string') return null;
                      const set = (next: string) => update(i, { ...obj, [k]: next });
                      if (isImageKey(k)) return <MediaField key={k} label={fieldLabel(k)} value={v} onChange={set} kind="image" />;
                      if (isUrlKey(k)) return <MediaField key={k} label={fieldLabel(k)} value={v} onChange={set} kind="link" />;
                      return (
                        <TextField
                          key={k}
                          label={fieldLabel(k)}
                          value={v}
                          onChange={set}
                          placeholder={/date/i.test(k) ? 'e.g. 24 Nov 2026' : /time/i.test(k) ? 'e.g. 7:00 PM' : undefined}
                        />
                      );
                    })}
                    <button type="button" onClick={() => remove(i)} className="flex items-center gap-2 text-xs tracking-[0.14em] uppercase text-kumkum/80 hover:text-kumkum cursor-pointer">
                      <Trash2 className="w-3.5 h-3.5" />
                      Remove {singular.toLowerCase()}
                    </button>
                  </div>
                )}
              </div>
            );
          })}
          <button
            type="button"
            onClick={add}
            className="w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl border-2 border-dashed border-gold/50 text-[0.7rem] tracking-[0.16em] uppercase text-gold hover:bg-parchment cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            Add {singular.toLowerCase()}
          </button>
        </div>
      )}
    </div>
  );
};

/** Picks the right control for a block prop from its name and value. */
export const PropField = ({ propKey, value, onChange }: { propKey: string; value: unknown; onChange: (v: unknown) => void }) => {
  const label = fieldLabel(propKey);
  if (Array.isArray(value)) return <ListField propKey={propKey} value={value} onChange={onChange} />;
  if (typeof value === 'boolean') return <Toggle label={label} checked={value} onChange={onChange} />;
  if (typeof value !== 'string') return null;
  if (isColorKey(propKey)) return <ColorField label={label} value={value} onChange={onChange} />;
  if (isImageKey(propKey)) return <MediaField label={label} value={value} onChange={onChange} kind="image" />;
  if (isUrlKey(propKey)) return <MediaField label={label} value={value} onChange={onChange} kind="link" />;
  return <TextField label={label} value={value} onChange={onChange} multiline={isLongText(propKey, value)} />;
};
