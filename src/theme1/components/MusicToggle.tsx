interface MusicToggleProps {
  isMuted: boolean;
  onToggle: () => void;
}

export default function MusicToggle({ isMuted, onToggle }: MusicToggleProps) {
  return (
    <button
      onClick={onToggle}
      // Added group to handle hover states, and z-[100] ensures it's always clickable
      className="fixed bottom-8 right-8 z-[300] w-14 h-14 bg-gradient-to-br from-[#7B1113] to-[#4A0A0B] border-[3px] border-[#D4AF37] rounded-full flex items-center justify-center text-[#D4AF37] shadow-[0_8px_16px_rgba(0,0,0,0.4)] hover:scale-105 hover:shadow-[0_10px_20px_rgba(212,175,55,0.3)] transition-all duration-300 group overflow-hidden"
      aria-label={isMuted ? "Play music" : "Pause music"}
    >
      {/* Decorative inner gold ring */}
      <div className="absolute inset-1 border border-[#D4AF37]/40 rounded-full pointer-events-none group-hover:border-[#D4AF37]/80 transition-colors duration-300"></div>
      
      {/* Background ripple effect on hover */}
      <div className="absolute inset-0 bg-[#D4AF37]/20 scale-0 group-hover:scale-100 rounded-full transition-transform duration-500 origin-center"></div>

      {isMuted ? (
        // MUTED STATE (Static, slashed icon)
        <svg 
          xmlns="http://www.w3.org/2000/svg" 
          width="22" 
          height="22" 
          viewBox="0 0 24 24" 
          fill="none" 
          stroke="currentColor" 
          strokeWidth="2" 
          strokeLinecap="round" 
          strokeLinejoin="round" 
          className="relative z-10 opacity-80"
        >
          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
      ) : (
        // PLAYING STATE (Spinning record/disk with animated music notes)
        <div className="relative z-10 flex items-center justify-center w-full h-full">
          
          {/* Central Spinning Music Icon */}
          <div className="animate-[spin_4s_linear_infinite] flex items-center justify-center">
            {/* Using a classic music note icon that looks great while spinning */}
            <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="20" 
              height="20" 
              viewBox="0 0 24 24" 
              fill="currentColor" 
              stroke="none"
              className="drop-shadow-md"
            >
              <path d="M9 18V5l12-2v13"></path>
              <circle cx="6" cy="18" r="3"></circle>
              <circle cx="18" cy="16" r="3"></circle>
            </svg>
          </div>

          {/* Floating Music Notes Animation */}
          {/* These notes will float up and fade out continuously while music plays */}
          <span className="absolute top-1 right-2 text-[#D4AF37] animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-75 text-[10px]">
            ♪
          </span>
          <span className="absolute top-2 left-2 text-[#D4AF37] animate-[ping_2.5s_cubic-bezier(0,0,0.2,1)_infinite_0.5s] opacity-60 text-[8px]">
            ♫
          </span>
          
          {/* Subtle glowing pulse ring behind the spinning icon */}
          <div className="absolute inset-0 rounded-full bg-[#D4AF37] opacity-20 animate-pulse mix-blend-screen pointer-events-none"></div>
        </div>
      )}
    </button>
  );
}