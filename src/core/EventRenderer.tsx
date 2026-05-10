import React, { Suspense } from 'react';
import { useBuilderStore } from '../store/useBuilderStore';
import { BlockRegistry } from './BlockRegistry';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Loading, SectionLoader } from '../components/ui/Loading';

gsap.registerPlugin(ScrollTrigger);

export const EventRenderer: React.FC = () => {
  const { config, mode, selectedBlockId, setSelectedBlockId } = useBuilderStore();
  const audioRef = React.useRef<HTMLAudioElement | null>(null);
  const [isMuted, setIsMuted] = React.useState(false);
  const [hasStarted, setHasStarted] = React.useState(false);

  const containerRef = React.useRef<HTMLDivElement>(null);

  // Refresh ScrollTrigger whenever config or mode changes
  React.useEffect(() => {
    const timer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 200);
    return () => clearTimeout(timer);
  }, [config, mode]);

  // Handle dynamic layout changes (lazy loading, image loading, etc)
  React.useEffect(() => {
    if (!containerRef.current) return;

    const observer = new ResizeObserver(() => {
      ScrollTrigger.refresh();
    });

    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // Sync audio element with config
  React.useEffect(() => {
    const audio = audioRef.current;
    if (audio && config.global.audioUrl) {
      audio.src = config.global.audioUrl;
      audio.load();
    }
  }, [config.global.audioUrl]);

  const toggleMute = (e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
      e.preventDefault();
    }
    
    if (audioRef.current) {
      const newMutedState = !isMuted;
      audioRef.current.muted = newMutedState;
      if (!newMutedState) {
        audioRef.current.play().catch(console.error);
        setHasStarted(true);
      }
      setIsMuted(newMutedState);
    }
  };

  const handleInitPlay = () => {
    if (audioRef.current && !hasStarted && config.global.isMusicEnabled !== false) {
      audioRef.current.play()
        .then(() => setHasStarted(true))
        .catch(console.error);
    }
  };

  if (!config || !config.blocks || config.blocks.length === 0) {
    return <div className="p-8 text-center text-brand-text-primary font-bold">No blocks found in event configuration.</div>;
  }

  const isMusicEnabled = config.global.isMusicEnabled !== false;

  return (
    <div ref={containerRef} className={`flex flex-col min-h-screen ${mode === 'builder' ? 'cursor-default' : ''}`}>
      {config.global.audioUrl && isMusicEnabled && (
        <audio 
          ref={audioRef} 
          loop 
          muted={isMuted}
          playsInline
          className="hidden"
        />
      )}
      
      {config.blocks.map((block) => {
        const ThemeBlocks = BlockRegistry[config.theme.id] || BlockRegistry['royal-indian'];
        const BlockComponent = ThemeBlocks[block.type];

        if (!BlockComponent) {
          console.warn(`No component registered for theme: ${config.theme.id}, block type: ${block.type}`);
          return null;
        }

        const isSelected = selectedBlockId === block.id;

        return (
          <div 
            key={block.id}
            onClick={() => mode === 'builder' && setSelectedBlockId(block.id)}
            className={`relative transition-all duration-300 ${
              mode === 'builder' 
                ? `cursor-pointer hover:ring-2 hover:ring-indigo-500/50 hover:z-[210] ${
                    isSelected ? 'ring-4 ring-indigo-600 ring-inset z-[210] shadow-2xl' : ''
                  }` 
                : ''
            }`}
          >
            {/* Selection Label in Builder Mode */}
            {mode === 'builder' && isSelected && (
              <div className="absolute top-4 left-4 z-[30] bg-indigo-600 text-white px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg animate-in fade-in zoom-in-95">
                Editing: {block.type}
              </div>
            )}

            <Suspense fallback={<SectionLoader type={block.type} />}>
              <BlockComponent 
                config={config} 
                props={block.props || {}} 
                id={block.id}
                mode={mode}
                isMuted={isMuted}
                onToggle={toggleMute}
                onInitOpen={handleInitPlay}
                onOpen={() => {}} 
              />
            </Suspense>
          </div>
        );
      })}
    </div>
  );
};
