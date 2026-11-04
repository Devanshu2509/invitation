import qrcode from 'qrcode-generator';

// A printable 4×6 inch card at 300 DPI
export const CARD_WIDTH = 1200;
export const CARD_HEIGHT = 1800;

type DotShape = 'round' | 'octagon' | 'soft-square';

export interface QrCardStyle {
  background: [string, string];
  frame: string;
  /** Devanagari heading colour, when the frame colour is too pale to read as text */
  heading?: string;
  panel: string;
  ink: string;
  title: string;
  muted: string;
  kicker: string;
  /** Font family for the kicker's script; Devanagari when not set */
  kickerFont?: string;
  invite: string;
  motifPetals: number;
  motifOpacity: number;
  sparkles: boolean;
  dots: DotShape;
  /** Corner rounding of the finder eyes, in modules: [outer ring, centre]. Rounder than [0.8, 0.7] stops some codes from scanning. */
  eyeRadius: [number, number];
}

// One look per invitation theme, so the card matches the invitation guests open
const THEME_STYLES: Record<string, QrCardStyle> = {
  'royal-indian': {
    background: ['#5E0F1E', '#24050C'],
    frame: '#D9B76A',
    panel: '#FBF3E2',
    ink: '#5A0E1C',
    title: '#F3DFA8',
    muted: 'rgba(251, 243, 226, 0.72)',
    kicker: 'शुभ विवाह',
    invite: 'You are cordially invited',
    motifPetals: 24,
    motifOpacity: 0.14,
    sparkles: false,
    dots: 'round',
    eyeRadius: [0.8, 0.7],
  },
  'modern-minimal': {
    background: ['#1B2747', '#0A1024'],
    frame: '#CDB884',
    panel: '#F6F3EC',
    ink: '#16213E',
    title: '#F1E6C8',
    muted: 'rgba(241, 236, 224, 0.7)',
    kicker: 'शुभ विवाह',
    invite: 'Together with their families',
    motifPetals: 12,
    motifOpacity: 0.08,
    sparkles: true,
    dots: 'soft-square',
    eyeRadius: [0.5, 0.4],
  },
  'sophisticated-reception': {
    background: ['#23222B', '#0D0D12'],
    frame: '#D8C39A',
    panel: '#F7F1E6',
    ink: '#1F1E26',
    title: '#EBDDBF',
    muted: 'rgba(235, 221, 191, 0.7)',
    kicker: 'स्वागत समारोह',
    invite: 'Join us for an evening of celebration',
    motifPetals: 20,
    motifOpacity: 0.1,
    sparkles: true,
    dots: 'octagon',
    eyeRadius: [0.3, 0.2],
  },
  'south-mangalam': {
    background: ['#0F4D3A', '#06241B'],
    frame: '#D4AF37',
    panel: '#FBF7EC',
    ink: '#0B3D2E',
    title: '#F3DFA8',
    muted: 'rgba(251, 247, 236, 0.72)',
    kicker: 'சுப முகூர்த்தம்',
    kickerFont: 'Tiro Tamil',
    invite: 'With the blessings of our elders',
    motifPetals: 16,
    motifOpacity: 0.14,
    sparkles: false,
    dots: 'round',
    eyeRadius: [0.8, 0.7],
  },
  'bengali-bibaho': {
    background: ['#B3121A', '#4E0508'],
    frame: '#E8C468',
    panel: '#FFFBF3',
    ink: '#7A0A10',
    title: '#FFF1D6',
    muted: 'rgba(255, 241, 214, 0.75)',
    kicker: 'শুভ বিবাহ',
    kickerFont: 'Tiro Bangla',
    invite: 'You are cordially invited',
    motifPetals: 20,
    motifOpacity: 0.16,
    sparkles: false,
    dots: 'round',
    eyeRadius: [0.8, 0.7],
  },
  'punjabi-phulkari': {
    background: ['#A3195B', '#4A0727'],
    frame: '#F2A900',
    panel: '#FFF9F0',
    ink: '#6E0F3D',
    title: '#FFE6A6',
    muted: 'rgba(255, 230, 166, 0.75)',
    kicker: 'ਸ਼ੁਭ ਵਿਆਹ',
    kickerFont: 'Tiro Gurmukhi',
    invite: 'Come dance at our wedding',
    motifPetals: 8,
    motifOpacity: 0.18,
    sparkles: true,
    dots: 'octagon',
    eyeRadius: [0.5, 0.4],
  },
  'aesthetic-birthday': {
    background: ['#FBE7EC', '#F2C4D0'],
    // Pale on purpose: mid-tone lines near the code confuse scanners on this light card
    frame: '#E7A9BB',
    heading: '#B25574',
    panel: '#FFFFFF',
    ink: '#8E2F4C',
    title: '#6E1F38',
    muted: 'rgba(110, 31, 56, 0.7)',
    kicker: 'जन्मोत्सव',
    invite: 'You are invited to celebrate',
    motifPetals: 8,
    motifOpacity: 0.16,
    sparkles: true,
    dots: 'round',
    eyeRadius: [0.8, 0.7],
  },
};

const EVENT_TYPE_FALLBACK: Record<string, string> = {
  wedding: 'royal-indian',
  reception: 'sophisticated-reception',
  birthday: 'aesthetic-birthday',
};

// Themes that share another theme's card look
const STYLE_ALIASES: Record<string, string> = {
  'royal-darbar': 'royal-indian',
};

export const getQrCardStyle = (themeId?: string, eventType?: string): QrCardStyle =>
  THEME_STYLES[STYLE_ALIASES[themeId || ''] || themeId || '']
  || THEME_STYLES[EVENT_TYPE_FALLBACK[eventType || '']]
  || THEME_STYLES['royal-indian'];

/** Canvas font for the kicker, in its own script. */
export const kickerFont = (style: QrCardStyle, px: number) => `400 ${px}px "${style.kickerFont || 'Tiro Devanagari Hindi'}", serif`;

// ---------- drawing helpers ----------

const PETAL = new Path2D('M0 -86 C 10 -70, 10 -56, 0 -46 C -10 -56, -10 -70, 0 -86 Z');
const INNER_PETAL = new Path2D('M0 -34 C 7 -24, 7 -16, 0 -10 C -7 -16, -7 -24, 0 -34 Z');

/** The same mandala as the site's <Mandala>, scaled so its outer ring has the given radius. */
export const drawMandala = (ctx: CanvasRenderingContext2D, cx: number, cy: number, radius: number, color: string, petals: number) => {
  const scale = radius / 96;
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(scale, scale);
  ctx.strokeStyle = color;
  ctx.lineWidth = 0.8;
  ctx.beginPath(); ctx.arc(0, 0, 96, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 36, 0, Math.PI * 2); ctx.stroke();
  for (let i = 0; i < petals; i++) {
    ctx.save();
    ctx.rotate((i * Math.PI * 2) / petals);
    ctx.stroke(PETAL);
    ctx.beginPath(); ctx.moveTo(0, -80); ctx.lineTo(0, -52); ctx.stroke();
    ctx.beginPath(); ctx.arc(0, -40, 1.6, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < petals / 2; i++) {
    ctx.save();
    ctx.rotate(((i * 2 + 0.5) * Math.PI * 2) / petals);
    ctx.stroke(INNER_PETAL);
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(0, 0, 8, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();
};

/** A small filled lotus, used as the emblem in the middle of the code. */
export const drawLotus = (ctx: CanvasRenderingContext2D, cx: number, cy: number, size: number, color: string) => {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 40, size / 40);
  ctx.fillStyle = color;
  ctx.fill(new Path2D('M0 -18 C 7 -9, 7 0, 0 10 C -7 0, -7 -9, 0 -18 Z'));
  ctx.fill(new Path2D('M0 10 C -11 8, -17 -1, -19 -9 C -10 -6, -4 0, 0 10 Z'));
  ctx.fill(new Path2D('M0 10 C 11 8, 17 -1, 19 -9 C 10 -6, 4 0, 0 10 Z'));
  ctx.fillRect(-14, 13, 28, 2.5);
  ctx.restore();
};

const drawSparkle = (ctx: CanvasRenderingContext2D, x: number, y: number, r: number, color: string) => {
  ctx.save();
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(x, y - r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.quadraticCurveTo(x, y, x, y + r);
  ctx.quadraticCurveTo(x, y, x - r, y);
  ctx.quadraticCurveTo(x, y, x, y - r);
  ctx.fill();
  ctx.restore();
};

export const roundRect = (ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => {
  // Adds a sub-path only, so several can be combined (e.g. a ring filled with evenodd)
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
};

export const setSpacing = (ctx: CanvasRenderingContext2D, px: number) => {
  // Not every browser supports canvas letter spacing; the card still reads fine without it
  if ('letterSpacing' in ctx) (ctx as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = `${px}px`;
};

export const wrapLines = (ctx: CanvasRenderingContext2D, text: string, maxWidth: number, maxLines: number) => {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let line = '';
  for (const word of words) {
    const next = line ? `${line} ${word}` : word;
    if (ctx.measureText(next).width > maxWidth && line) {
      lines.push(line);
      line = word;
    } else {
      line = next;
    }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    kept[maxLines - 1] = `${kept[maxLines - 1].replace(/\s+\S*$/, '')}…`;
    return kept;
  }
  return lines;
};

/** Draws the QR modules with themed dots, corner "eyes" and a lotus emblem in the middle. */
const drawQr = (ctx: CanvasRenderingContext2D, url: string, x: number, y: number, size: number, style: QrCardStyle) => {
  // High error correction leaves room for the emblem covering the centre
  const qr = qrcode(0, 'H');
  qr.addData(url);
  qr.make();
  const count = qr.getModuleCount();
  const cell = size / count;

  const inFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= count - 7) || (r >= count - 7 && c < 7);
  const emblemModules = Math.ceil(count * 0.18) | 1;
  const emblemStart = Math.floor((count - emblemModules) / 2);
  const inEmblem = (r: number, c: number) =>
    r >= emblemStart && r < emblemStart + emblemModules && c >= emblemStart && c < emblemStart + emblemModules;

  ctx.fillStyle = style.ink;
  for (let r = 0; r < count; r++) {
    for (let c = 0; c < count; c++) {
      if (!qr.isDark(r, c) || inFinder(r, c) || inEmblem(r, c)) continue;
      const cx = x + (c + 0.5) * cell;
      const cy = y + (r + 0.5) * cell;
      // Sizes were tuned with a decoder: thinner dots or wider gaps stop codes from scanning reliably
      ctx.beginPath();
      if (style.dots === 'round') {
        ctx.arc(cx, cy, cell * 0.58, 0, Math.PI * 2);
      } else if (style.dots === 'octagon') {
        const h = cell * 0.5;
        const cut = cell * 0.2;
        ctx.moveTo(cx - h + cut, cy - h); ctx.lineTo(cx + h - cut, cy - h); ctx.lineTo(cx + h, cy - h + cut);
        ctx.lineTo(cx + h, cy + h - cut); ctx.lineTo(cx + h - cut, cy + h); ctx.lineTo(cx - h + cut, cy + h);
        ctx.lineTo(cx - h, cy + h - cut); ctx.lineTo(cx - h, cy - h + cut); ctx.closePath();
      } else {
        roundRect(ctx, cx - cell * 0.5, cy - cell * 0.5, cell, cell, cell * 0.3);
      }
      ctx.fill();
    }
  }

  // Finder patterns ("eyes"). Scanners need a ring with a solid square-ish centre and
  // check them along the diagonals, so only their corner rounding changes per theme.
  const [outerRadius, innerRadius] = style.eyeRadius;
  const eye = (row: number, col: number) => {
    const ex = x + col * cell;
    const ey = y + row * cell;
    const outer = cell * 7;
    ctx.save();
    ctx.fillStyle = style.ink;
    ctx.beginPath();
    roundRect(ctx, ex, ey, outer, outer, cell * outerRadius);
    roundRect(ctx, ex + cell, ey + cell, outer - cell * 2, outer - cell * 2, cell * outerRadius * 0.5);
    ctx.fill('evenodd');
    ctx.beginPath();
    roundRect(ctx, ex + cell * 2, ey + cell * 2, cell * 3, cell * 3, cell * innerRadius);
    ctx.fill();
    ctx.restore();
  };
  eye(0, 0);
  eye(0, count - 7);
  eye(count - 7, 0);

  // Emblem
  const emblemSize = emblemModules * cell;
  const ecx = x + (emblemStart + emblemModules / 2) * cell;
  const ecy = y + (emblemStart + emblemModules / 2) * cell;
  ctx.fillStyle = style.panel;
  ctx.beginPath(); ctx.arc(ecx, ecy, emblemSize * 0.5, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = style.ink;
  ctx.lineWidth = cell * 0.35;
  ctx.beginPath(); ctx.arc(ecx, ecy, emblemSize * 0.43, 0, Math.PI * 2); ctx.stroke();
  drawLotus(ctx, ecx, ecy + emblemSize * 0.02, emblemSize * 0.62, style.ink);
};

export interface QrCardContent {
  url: string;
  title: string;
  style: QrCardStyle;
}

/** Paints the full invitation card. Waits for the site fonts so the text is drawn in them. */
export const drawQrCard = async (canvas: HTMLCanvasElement, { url, title, style }: QrCardContent) => {
  await Promise.all([
    document.fonts.load('500 96px "Cormorant Garamond"'),
    document.fonts.load('italic 500 96px "Cormorant Garamond"'),
    document.fonts.load('400 30px "Jost"'),
    document.fonts.load(kickerFont(style, 60), style.kicker),
  ]).catch(() => undefined);

  canvas.width = CARD_WIDTH;
  canvas.height = CARD_HEIGHT;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const W = CARD_WIDTH;
  const H = CARD_HEIGHT;
  const mid = W / 2;

  // Background and motif
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, style.background[0]);
  bg.addColorStop(1, style.background[1]);
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(mid, 760, 50, mid, 760, 760);
  glow.addColorStop(0, `${style.frame}33`);
  glow.addColorStop(1, `${style.frame}00`);
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalAlpha = style.motifOpacity;
  drawMandala(ctx, mid, 1040, 760, style.frame, style.motifPetals);
  ctx.restore();

  if (style.sparkles) {
    const points = [[180, 300, 14], [1030, 260, 10], [130, 1180, 9], [1070, 1320, 13], [240, 1620, 8], [960, 1660, 9], [1000, 520, 7], [200, 820, 7]];
    points.forEach(([px, py, r]) => drawSparkle(ctx, px, py, r, style.frame));
  }

  // Double frame with corner jewels
  ctx.strokeStyle = style.frame;
  ctx.globalAlpha = 0.9;
  ctx.lineWidth = 3;
  ctx.beginPath();
  roundRect(ctx, 44, 44, W - 88, H - 88, 26);
  ctx.stroke();
  ctx.globalAlpha = 0.45;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  roundRect(ctx, 64, 64, W - 128, H - 128, 18);
  ctx.stroke();
  ctx.globalAlpha = 1;
  [[44, 44], [W - 44, 44], [44, H - 44], [W - 44, H - 44]].forEach(([jx, jy]) => {
    ctx.fillStyle = style.frame;
    ctx.beginPath();
    ctx.moveTo(jx, jy - 14); ctx.lineTo(jx + 14, jy); ctx.lineTo(jx, jy + 14); ctx.lineTo(jx - 14, jy); ctx.closePath();
    ctx.fill();
  });

  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';

  // Small mandala crest and Devanagari heading
  drawMandala(ctx, mid, 175, 48, style.frame, 12);
  ctx.fillStyle = style.heading ?? style.frame;
  ctx.font = kickerFont(style, 66);
  setSpacing(ctx, 0);
  ctx.fillText(style.kicker, mid, 320);

  ctx.fillStyle = style.muted;
  ctx.font = '400 26px "Jost", sans-serif';
  setSpacing(ctx, 7);
  ctx.fillText(style.invite.toUpperCase(), mid, 385);
  setSpacing(ctx, 0);

  // Event title, up to two lines
  ctx.fillStyle = style.title;
  ctx.font = 'italic 500 92px "Cormorant Garamond", serif';
  const lines = wrapLines(ctx, title, W - 260, 2);
  const titleTop = lines.length > 1 ? 480 : 510;
  lines.forEach((line, i) => ctx.fillText(line, mid, titleTop + i * 96));

  // Lotus divider
  const dividerY = titleTop + (lines.length - 1) * 96 + 70;
  ctx.strokeStyle = style.frame;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.7;
  ctx.beginPath(); ctx.moveTo(mid - 230, dividerY); ctx.lineTo(mid - 40, dividerY); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(mid + 40, dividerY); ctx.lineTo(mid + 230, dividerY); ctx.stroke();
  ctx.globalAlpha = 1;
  drawLotus(ctx, mid, dividerY - 4, 46, style.frame);

  // Code panel
  const panelSize = 780;
  const panelX = mid - panelSize / 2;
  const panelY = dividerY + 70;
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
  ctx.shadowBlur = 50;
  ctx.shadowOffsetY = 20;
  ctx.fillStyle = style.panel;
  ctx.beginPath();
  roundRect(ctx, panelX, panelY, panelSize, panelSize, 48);
  ctx.fill();
  ctx.restore();
  // Kept faint: a strong line this close to the code is mistaken for part of it by scanners
  ctx.strokeStyle = style.frame;
  ctx.lineWidth = 2;
  ctx.globalAlpha = 0.4;
  ctx.beginPath();
  roundRect(ctx, panelX + 18, panelY + 18, panelSize - 36, panelSize - 36, 34);
  ctx.stroke();
  ctx.globalAlpha = 1;

  const qrSize = 620;
  drawQr(ctx, url, mid - qrSize / 2, panelY + (panelSize - qrSize) / 2, qrSize, style);

  // Instructions and link
  const footY = panelY + panelSize + 95;
  ctx.fillStyle = style.title;
  ctx.font = '500 52px "Cormorant Garamond", serif';
  ctx.fillText('Scan to open your invitation', mid, footY);
  ctx.fillStyle = style.muted;
  ctx.font = '400 28px "Jost", sans-serif';
  ctx.fillText(url.replace(/^https?:\/\//, ''), mid, footY + 58);

  ctx.fillStyle = style.frame;
  ctx.font = '400 24px "Jost", sans-serif';
  setSpacing(ctx, 6);
  ctx.fillText('AAMANTRAN  ·  आमंत्रण', mid, H - 110);
  setSpacing(ctx, 0);
};
