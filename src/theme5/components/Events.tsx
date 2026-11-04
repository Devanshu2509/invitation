import { useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useBuilderSafeGSAP } from '../../core/useBuilderSafeGSAP';
import { RoyalDivider } from './RoyalOrnaments';
import { getCouple, isRealLink } from '../royalUtils';
import { ceremonyTiming, directionsUrl } from '../../core/calendar';
import AddToCalendar from './AddToCalendar';
import CeremonyMotif from './CeremonyMotif';
import { ceremonyStyle } from '../ceremonies';
import { getSkin, scriptProps } from '../skins';

gsap.registerPlugin(ScrollTrigger);

export default function Events({ config = {}, props }: any) {
  const containerRef = useRef(null);
  const items = props?.items || [];
  const heading = props?.heading || 'Wedding Itinerary';
  const { bride, groom } = getCouple(config);
  const skin = getSkin(config?.theme?.id);
  // The city or area, added to venue searches and calendar locations
  const area: string = config?.global?.location || '';
  const invitationLink = config?.slug && typeof window !== 'undefined' ? `${window.location.origin}/${config.slug}` : '';

  useBuilderSafeGSAP(
    undefined,
    // Scroll-triggered reveal — only in live mode
    () => {
      gsap.from(".event-card", {
        opacity: 0,
        y: 40,
        duration: 1,
        stagger: 0.18,
        ease: "power3.out",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
        }
      });
    },
    { scope: containerRef }
  );

  return (
    <section ref={containerRef} className="royal-night relative overflow-hidden py-20 md:py-28">
      <div className={`absolute inset-0 ${skin.pattern}`} aria-hidden="true" />
      <div className="relative max-w-2xl mx-auto px-5 sm:px-8">
        <div className="text-center">
          <p {...scriptProps(skin)} className="text-[var(--theme-secondary)] text-lg">{skin.programme}</p>
          <h2 className="mt-2 font-brand-heading italic text-[#FFF8EC] text-[clamp(2rem,8vw,3.25rem)] leading-tight">{heading}</h2>
          <RoyalDivider className="mt-5" />
        </div>

        {/* A timeline of ceremonies, one under the other — the natural order on a phone */}
        <ol className="relative mt-12 space-y-6">
          <span className="absolute left-[1.15rem] top-4 bottom-4 w-px bg-gradient-to-b from-[var(--theme-secondary)] via-[var(--theme-secondary)]/50 to-transparent" aria-hidden="true" />
          {items.map((event: any, index: number) => {
            const look = ceremonyStyle(event.title);
            return (
            <li key={event.id || index} className="event-card relative pl-12">
              {/* Marker on the timeline, in the ceremony's colour */}
              <span
                className="absolute left-0 top-6 w-[2.35rem] h-[2.35rem] rounded-full border-2 border-[var(--theme-secondary)] flex items-center justify-center font-brand-heading text-base shadow-[0_0_0_4px_rgba(0,0,0,0.25)]"
                style={{ background: `linear-gradient(135deg, ${look.band[0]}, ${look.band[1]})`, color: look.ink }}
              >
                {index + 1}
              </span>

              <article className="rounded-2xl bg-gradient-to-b from-[#FFF8EC] to-[#F4E8D2] border border-[var(--theme-secondary)]/60 shadow-[0_18px_36px_-18px_rgba(0,0,0,0.6)]">
                {/* Header band: the ceremony's colours, name in the regional script and its motif */}
                <header className="relative rounded-t-2xl px-5 sm:px-6 py-4 overflow-hidden" style={{ background: `linear-gradient(120deg, ${look.band[0]}, ${look.band[1]})`, color: look.ink }}>
                  <CeremonyMotif motif={look.motif} className="absolute -right-3 -top-3 w-24 h-24 opacity-25" />
                  <p {...scriptProps(skin)} className="relative text-sm opacity-90">{skin.ceremonyNames[look.key] ?? skin.ceremonyNames.default}</p>
                  <h3 className="relative font-brand-heading text-2xl sm:text-[1.7rem] leading-tight pr-14">{event.title}</h3>
                </header>
                <div className="p-5 sm:p-6 pt-4 sm:pt-5">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[var(--theme-text-primary)] font-brand-body">
                  {event.date && <span>{event.date}</span>}
                  {event.date && event.time && <span className="w-1 h-1 rounded-full bg-[var(--theme-secondary)]" aria-hidden="true" />}
                  {event.time && <span className="font-bold text-[var(--theme-primary)]">{event.time}</span>}
                </div>
                {event.venueName && (
                  <p className="mt-2 flex items-start gap-2 text-sm text-[var(--theme-text-secondary)] font-brand-body">
                    <svg viewBox="0 0 24 24" className="w-4 h-4 mt-0.5 shrink-0 text-[var(--theme-secondary)]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" /><circle cx="12" cy="9.5" r="2.5" />
                    </svg>
                    {event.venueName}
                  </p>
                )}
                {event.dressCode && (
                  <p className="mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-brand-body" style={{ background: `${look.band[0]}26`, color: look.band[1] }}>
                    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                      <path d="M12 6a2 2 0 1 1 2 2c-1 0-2 .7-2 1.7V10l9 6.5a1 1 0 0 1-.6 1.8H3.6a1 1 0 0 1-.6-1.8L12 10" />
                    </svg>
                    <span><span className="opacity-70">Dress code:</span> {event.dressCode}</span>
                  </p>
                )}
                {event.mapImage && (
                  <img src={event.mapImage} alt={`Map to ${event.venueName || event.title}`} loading="lazy" className="mt-4 w-full h-32 object-cover rounded-lg border border-[var(--theme-secondary)]/30" />
                )}
                {(() => {
                  // Directions work from the venue name alone; a pasted map link is used when given
                  const mapsUrl = directionsUrl(isRealLink(event.googleMapsUrl) ? event.googleMapsUrl : '', event.venueName, area);
                  const timing = ceremonyTiming(event.date, event.time, config?.global?.date);
                  if (!mapsUrl && !timing) return null;
                  return (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {mapsUrl && (
                        <a
                          href={mapsUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 min-h-11 px-5 rounded-full bg-[var(--theme-primary)] text-[#FFF8EC] text-xs tracking-[0.18em] uppercase font-brand-body hover:brightness-110 transition"
                        >
                          Directions
                          <svg viewBox="0 0 24 24" className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="M7 17L17 7M9 7h8v8" /></svg>
                        </a>
                      )}
                      {timing && (
                        <AddToCalendar
                          event={{
                            title: `${event.title} · ${bride.firstName} & ${groom.firstName}`,
                            timing,
                            location: [event.venueName, area].filter(Boolean).join(', '),
                            details: invitationLink ? `Invitation: ${invitationLink}` : undefined,
                          }}
                          fileName={`${event.title || 'ceremony'}`.toLowerCase().replace(/[^a-z0-9]+/g, '-')}
                        />
                      )}
                    </div>
                  );
                })()}
                </div>
              </article>
            </li>
            );
          })}
        </ol>

        {/* Closing blessing */}
        <div className="event-card mt-16 text-center text-[#FFF8EC]">
          <p className="font-brand-heading italic text-lg text-[#FFF8EC]/80">Your presence is our blessing</p>
          <p className="mt-3 font-brand-accent text-[var(--theme-secondary)] text-5xl">{bride.firstName} &amp; {groom.firstName}</p>
          <p {...scriptProps(skin)} className="mt-4 text-[var(--theme-secondary)]/80">{skin.closing}</p>
        </div>
      </div>
    </section>
  );
}
