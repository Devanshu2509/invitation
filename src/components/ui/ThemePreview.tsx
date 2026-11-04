import { useEffect, useState } from 'react';
import { useInView } from './useInView';

// Invitations are designed mobile-first, so previews render at a phone viewport
const VIEWPORT_WIDTH = 390;
const VIEWPORT_HEIGHT = 844;

interface ThemePreviewProps {
  themeId: string;
  title: string;
  className?: string;
  /** Let visitors tap and scroll inside the preview. */
  interactive?: boolean;
  style?: React.CSSProperties;
}

/**
 * A live, scaled-down render of a theme's demo invitation.
 * The iframe is only created once the preview nears the viewport, so phones
 * don't load every theme up front.
 */
export const ThemePreview = ({ themeId, title, className = '', interactive = false, style }: ThemePreviewProps) => {
  const [containerRef, inView] = useInView<HTMLDivElement>('300px 0px');
  const [scale, setScale] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      setScale(Math.max(width / VIEWPORT_WIDTH, height / VIEWPORT_HEIGHT));
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, [containerRef]);

  return (
    <div
      ref={containerRef}
      className={`relative overflow-hidden bg-[#2a0a12] ${className}`}
      style={style}
    >
      {/* Shimmer placeholder until the invitation has loaded */}
      <div className={`absolute inset-0 transition-opacity duration-700 ${loaded ? 'opacity-0' : 'opacity-100'}`}>
        <div className="absolute inset-0 bg-[linear-gradient(110deg,#2a0a12_30%,#4a1420_50%,#2a0a12_70%)] bg-[length:200%_100%] animate-[shimmer_1.6s_linear_infinite]" />
      </div>
      {inView && scale > 0 && (
        <iframe
          src={`/demo/${themeId}?embed=1`}
          title={title}
          tabIndex={interactive ? 0 : -1}
          onLoad={() => setTimeout(() => setLoaded(true), 400)}
          className={`absolute top-0 left-1/2 border-0 origin-top transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'}`}
          style={{
            width: VIEWPORT_WIDTH,
            height: VIEWPORT_HEIGHT,
            transform: `translateX(-50%) scale(${scale})`,
            pointerEvents: interactive ? 'auto' : 'none',
          }}
        />
      )}
    </div>
  );
};
