import api from '../services/api';
import { uploadBlob } from './imageUpload';
import { drawLotus, drawMandala, getQrCardStyle, kickerFont, roundRect, setSpacing } from './qrCard';

// The size WhatsApp, Facebook and others expect for a large link preview
const WIDTH = 1200;
const HEIGHT = 630;

const OCCASION_LINE: Record<string, string> = {
  wedding: 'invite you to celebrate their wedding',
  reception: 'invite you to their wedding reception',
  birthday: 'invite you to the celebration',
};

interface PreviewEvent {
  id: string;
  title: string;
  slug: string;
  event_type: string;
  config?: any;
}

/** The people the invitation is from: the couple's first names, or the invitation's title. */
const headline = (config: any, title: string) => {
  const find = (role: string) => config?.principals?.find((p: any) => p.role === role)?.firstName;
  const [bride, groom] = [find('bride'), find('groom')];
  return bride && groom ? `${bride} & ${groom}` : title;
};

const formatDate = (iso?: string) => {
  const d = iso ? new Date(iso) : null;
  if (!d || Number.isNaN(d.getTime())) return '';
  return d.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
};

/** What the preview shows; when this changes, the image is drawn again. */
const previewKey = (event: PreviewEvent) =>
  JSON.stringify([headline(event.config, event.title), event.title, event.event_type, event.config?.global?.date, event.config?.theme?.id, 1]);

/** Draws the 1200×630 preview card in the invitation theme's colours. */
export const drawLinkPreview = async (canvas: HTMLCanvasElement, event: PreviewEvent) => {
  const style = getQrCardStyle(event.config?.theme?.id, event.event_type);
  await Promise.all([
    document.fonts.load('80px "Great Vibes"'),
    document.fonts.load('italic 500 40px "Cormorant Garamond"'),
    document.fonts.load('400 24px "Jost"'),
    document.fonts.load(kickerFont(style, 40), style.kicker),
  ]).catch(() => undefined);

  canvas.width = WIDTH;
  canvas.height = HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const mid = WIDTH / 2;

  const bg = ctx.createLinearGradient(0, 0, 0, HEIGHT);
  bg.addColorStop(0, style.background[0]);
  bg.addColorStop(1, style.background[1]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  ctx.save();
  ctx.globalAlpha = style.motifOpacity + 0.04;
  drawMandala(ctx, mid, HEIGHT / 2, 520, style.frame, style.motifPetals);
  ctx.restore();

  // Double frame
  ctx.strokeStyle = style.frame;
  ctx.lineWidth = 3;
  ctx.globalAlpha = 0.9;
  ctx.beginPath(); roundRect(ctx, 28, 28, WIDTH - 56, HEIGHT - 56, 22); ctx.stroke();
  ctx.lineWidth = 1.5;
  ctx.globalAlpha = 0.45;
  ctx.beginPath(); roundRect(ctx, 44, 44, WIDTH - 88, HEIGHT - 88, 14); ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.textAlign = 'center';
  ctx.fillStyle = style.heading ?? style.frame;
  ctx.font = kickerFont(style, 44);
  ctx.fillText(style.kicker, mid, 150);

  // Names, shrunk to fit long ones
  const names = headline(event.config, event.title);
  let size = 120;
  ctx.font = `${size}px "Great Vibes", cursive`;
  while (ctx.measureText(names).width > WIDTH - 200 && size > 60) {
    size -= 6;
    ctx.font = `${size}px "Great Vibes", cursive`;
  }
  ctx.fillStyle = style.title;
  ctx.fillText(names, mid, 300);

  ctx.fillStyle = style.muted;
  ctx.font = 'italic 500 38px "Cormorant Garamond", serif';
  ctx.fillText(OCCASION_LINE[event.event_type] || 'invite you to celebrate', mid, 370);

  ctx.strokeStyle = style.frame;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.7;
  ctx.beginPath(); ctx.moveTo(mid - 200, 430); ctx.lineTo(mid - 36, 430); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mid + 36, 430); ctx.lineTo(mid + 200, 430); ctx.stroke();
  ctx.globalAlpha = 1;
  drawLotus(ctx, mid, 426, 40, style.frame);

  const date = formatDate(event.config?.global?.date);
  if (date) {
    ctx.fillStyle = style.title;
    ctx.font = '400 26px "Jost", sans-serif';
    setSpacing(ctx, 6);
    ctx.fillText(date.toUpperCase(), mid, 500);
    setSpacing(ctx, 0);
  }

  ctx.fillStyle = style.frame;
  ctx.font = '400 20px "Jost", sans-serif';
  setSpacing(ctx, 6);
  ctx.fillText('TAP TO OPEN YOUR INVITATION', mid, 560);
  setSpacing(ctx, 0);
};

/**
 * Makes sure the invitation has an up-to-date link-preview image, drawing and uploading
 * a new one when what it shows has changed. Returns the updated config, or null if nothing changed.
 */
export const refreshLinkPreview = async (event: PreviewEvent): Promise<any | null> => {
  const key = previewKey(event);
  if (event.config?.ogImage && event.config?.ogKey === key) return null;

  const canvas = document.createElement('canvas');
  await drawLinkPreview(canvas, event);
  // JPEG: every link-preview crawler reads it, which isn't true of WebP
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.86));
  if (!blob) return null;

  const ogImage = await uploadBlob(blob);
  const config = { ...(event.config || {}), ogImage, ogKey: key };
  await api.put(`/api/events/${event.id}`, { title: event.title, slug: event.slug, event_type: event.event_type, config });
  return config;
};
