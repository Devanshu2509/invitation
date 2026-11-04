import { forwardRef, useEffect, useImperativeHandle, useRef, useState } from 'react';
import { drawQrCard, getQrCardStyle } from '../../core/qrCard';

export interface QrInvitationCardHandle {
  /** The finished card as a PNG, for download or sharing. */
  toBlob: () => Promise<Blob | null>;
}

interface QrInvitationCardProps {
  url: string;
  title: string;
  themeId?: string;
  eventType?: string;
  className?: string;
}

/** A printable QR card styled after the invitation's own theme. */
export const QrInvitationCard = forwardRef<QrInvitationCardHandle, QrInvitationCardProps>(
  ({ url, title, themeId, eventType, className = '' }, ref) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [ready, setReady] = useState(false);

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      let cancelled = false;
      drawQrCard(canvas, { url, title, style: getQrCardStyle(themeId, eventType) }).then(() => {
        if (!cancelled) setReady(true);
      });
      return () => { cancelled = true; };
    }, [url, title, themeId, eventType]);

    useImperativeHandle(ref, () => ({
      toBlob: () => new Promise((resolve) => {
        if (!canvasRef.current) return resolve(null);
        canvasRef.current.toBlob(resolve, 'image/png');
      }),
    }));

    return (
      <div className={`relative ${className}`}>
        {!ready && (
          <div className="absolute inset-0 rounded-[18px] bg-[linear-gradient(110deg,#F4EAD7_30%,#FBF6EC_50%,#F4EAD7_70%)] bg-[length:200%_100%] animate-[shimmer_1.6s_linear_infinite]" />
        )}
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={`QR invitation card for ${title}`}
          className={`block w-full h-auto aspect-[2/3] rounded-[18px] shadow-[0_24px_50px_-20px_rgba(22,5,10,0.55)] transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
        />
      </div>
    );
  },
);
QrInvitationCard.displayName = 'QrInvitationCard';
