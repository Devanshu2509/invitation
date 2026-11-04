import React, { Suspense } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { BlockRegistry } from './BlockRegistry';
import { sectionMeta } from '../components/builder/labels';
import { resolveAudioUrl } from './ThemeDefaults';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SectionLoader } from '../components/ui/Loading';

gsap.registerPlugin(ScrollTrigger);

export const EventRenderer: React.FC = () => {
  const { config, mode, selectedBlockId, setSelectedBlockId } = useBuilderStore();
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = React.useState(false);
  const [hasStarted, setHasStarted] = React.useState(false);
  const containerRef = React.useRef<HTMLDivElement>(null);

  // Single clean refresh when switching to live mode
  React.useEffect(() => {
    if (mode === 'live') {
      const timer = setTimeout(() => ScrollTrigger.refresh(), 300);
      return () => clearTimeout(timer);
    }
  }, [mode]);

  // Sync audio
  React.useEffect(() => {
    const audio = audioRef.current;
    if (audio && config.global.audioUrl) {
      audio.src = resolveAudioUrl(config.global.audioUrl) as string;
      audio.load();
    }
  }, [config.global.audioUrl]);

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) { e.stopPropagation(); e.preventDefault(); }
    const audio = audioRef.current;
    if (!audio) return;
    // Nothing playing yet (envelope still closed, or autoplay was blocked): start the song
    if (!hasStarted || audio.paused) {
      audio.muted = false;
      setIsMuted(false);
      audio.play().then(() => setHasStarted(true)).catch(console.error);
      return;
    }
    const newMutedState = !isMuted;
    audio.muted = newMutedState;
    setIsMuted(newMutedState);
  };

  // What the music button should show: only "playing" once sound is actually coming out
  const isPlaying = hasStarted && !isMuted;

  const handleInitPlay = () => {
    if (audioRef.current && !hasStarted && config.global.isMusicEnabled !== false) {
      audioRef.current.play().then(() => setHasStarted(true)).catch(console.error);
    }
  };

  if (!config || !config.blocks || config.blocks.length === 0) {
    return <div className="p-8 text-center text-brand-text-primary font-bold">No blocks found.</div>;
  }

  return (
    <div ref={containerRef} className={`flex flex-col min-h-screen ${mode === 'builder' ? 'cursor-default' : ''}`}>
      {config.global.audioUrl && config.global.isMusicEnabled !== false && (
        <audio ref={audioRef} loop muted={isMuted} playsInline className="hidden" />
      )}
      
      {config.blocks.map((block) => {
        const ThemeBlocks = BlockRegistry[config.theme.id] || BlockRegistry['royal-indian'];
        const BlockComponent = ThemeBlocks[block.type];

        if (!BlockComponent) return null;

        const isSelected = selectedBlockId === block.id;
        const isBuilder = mode === 'builder';

        return (
          <div
            key={block.id}
            data-block-id={block.id}
            onClick={() => isBuilder && setSelectedBlockId(block.id)}
            className={`relative ${isBuilder ? 'group/block cursor-pointer scroll-mt-4' : ''} ${
              // In the editor the music button is `fixed`; a transform keeps it inside its own strip of the preview
              isBuilder && block.type === 'music' ? 'h-24 [transform:translateZ(0)]' : ''
            }`}
          >
            {/* Selection outline and label, drawn above the section so its own backgrounds can't hide them */}
            {isBuilder && (
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-0 z-[205] transition-all duration-200 ${
                  isSelected
                    ? 'border-[3px] border-[#D9B76A] shadow-[inset_0_0_0_1px_rgba(62,10,18,0.35)]'
                    : 'border-2 border-dashed border-transparent group-hover/block:border-[#D9B76A]/80'
                }`}
              />
            )}
            {isBuilder && isSelected && (
              <div className="pointer-events-none absolute top-3 left-3 z-[206] flex items-center gap-2 rounded-full bg-[#16050A]/90 backdrop-blur px-3.5 py-1.5 font-[Jost,sans-serif] text-[10px] tracking-[0.18em] uppercase text-[#F3DFA8] shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-[#D9B76A]" />
                Editing {sectionMeta(block.type).label}
              </div>
            )}

            <Suspense fallback={<SectionLoader type={block.type} />}>
              <BlockComponent 
                config={config} 
                props={block.props || {}} 
                id={block.id}
                mode={mode}
                isMuted={isMuted}
                isPlaying={isPlaying}
                onToggle={toggleMute}
                onInitOpen={handleInitPlay}
                onOpen={() => {
                  // Refresh after envelope opens so live scroll animations recalculate
                  setTimeout(() => ScrollTrigger.refresh(), 300);
                }} 
              />
            </Suspense>
          </div>
        );
      })}
    </div>
  );
};
