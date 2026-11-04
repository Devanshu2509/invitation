import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';
import { RoyalDivider } from './RoyalOrnaments';
import { getSkin, scriptProps } from '../skins';

gsap.registerPlugin(ScrollTrigger, useGSAP);

// YouTube watch/share links → embeddable links; anything else is used as given
const getEmbedUrl = (url: string) => {
  if (!url) return null;
  try {
    if (url.includes('youtube.com/embed/')) return url;
    let videoId = '';
    if (url.includes('youtu.be/')) videoId = url.split('youtu.be/')[1].split('?')[0];
    else if (url.includes('youtube.com/watch')) videoId = new URL(url).searchParams.get('v') || '';
    return videoId ? `https://www.youtube.com/embed/${videoId}?rel=0&playsinline=1` : url;
  } catch {
    return null;
  }
};

const Corner = ({ className }: { className: string }) => (
  <span className={`absolute w-5 h-5 border-[var(--theme-secondary)] ${className}`} aria-hidden="true" />
);

export default function Story({ config = {}, props }: any) {
  const skin = getSkin(config?.theme?.id);
  const sectionRef = useRef<HTMLElement>(null);
  const storyText = props?.storyText || '';
  const familyMessage = props?.familyMessage || '';
  const videoUrl = getEmbedUrl(props?.videoUrl);

  useBuilderSafeGSAP(
    undefined,
    // Scroll-triggered reveal — only in live mode
    () => {
      gsap.from(".story-reveal", {
        y: 40,
        opacity: 0,
        duration: 1.1,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        }
      });
    },
    { scope: sectionRef }
  );

  return (
    <section ref={sectionRef} className="royal-paper py-20 md:py-28 relative overflow-hidden">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <div className="story-reveal">
          <p className="text-[var(--theme-secondary)] tracking-[0.35em] text-[10px] sm:text-xs uppercase font-brand-body">Our journey</p>
          <h2 className="mt-3 font-brand-heading italic text-[var(--theme-primary)] text-[clamp(2rem,8vw,3.25rem)] leading-tight">
            A match made in heaven
          </h2>
          <RoyalDivider className="mt-5" />
        </div>

        {storyText && (
          <p className="story-reveal mt-8 font-brand-heading italic text-[var(--theme-text-primary)] text-lg sm:text-xl leading-relaxed">
            “{storyText}”
          </p>
        )}

        {/* The video only appears once one has been added */}
        {videoUrl && (
          <div className="story-reveal mt-10 p-[3px] rounded-2xl bg-gradient-to-br from-[var(--theme-secondary)] via-[var(--theme-accent)] to-[var(--theme-secondary)] shadow-[0_20px_40px_-20px_rgba(0,0,0,0.5)]">
            <div className="relative aspect-video rounded-[13px] overflow-hidden bg-black">
              <iframe
                src={videoUrl}
                title="Our story"
                className="absolute inset-0 w-full h-full"
                allow="accelerometer; encrypted-media; fullscreen; picture-in-picture"
                loading="lazy"
              />
            </div>
          </div>
        )}

        {familyMessage && (
          <div className="story-reveal relative mt-12 royal-night text-[#FFF8EC] rounded-sm px-6 py-10 sm:px-10">
            <Corner className="top-3 left-3 border-t border-l" />
            <Corner className="top-3 right-3 border-t border-r" />
            <Corner className="bottom-3 left-3 border-b border-l" />
            <Corner className="bottom-3 right-3 border-b border-r" />
            <p {...scriptProps(skin)} className="text-[var(--theme-secondary)] text-lg">{skin.blessing}</p>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[var(--theme-secondary)]/80 font-brand-body mt-1">With the blessings of our elders</p>
            <p className="mt-5 font-brand-heading italic text-base sm:text-lg leading-relaxed text-[#FFF8EC]/90">{familyMessage}</p>
          </div>
        )}
      </div>
    </section>
  );
}
