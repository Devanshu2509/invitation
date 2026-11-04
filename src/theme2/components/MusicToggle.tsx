export default function MusicToggle({ isMuted, onToggle }: { isMuted: boolean; onToggle: (e?: React.MouseEvent) => void }) {
  return (
    <button
      onClick={onToggle}
      className="fixed bottom-8 right-8 z-[100] w-14 h-14 bg-gradient-to-br from-[#1E293B] to-[#020617] border-[1px] border-[#475569] rounded-full flex items-center justify-center text-[#E2E8F0] shadow-[0_8px_20px_rgba(0,0,0,0.6)] hover:scale-105 hover:border-[#94A3B8] transition-all duration-300 group overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#E2E8F0]/10 scale-0 group-hover:scale-100 rounded-full transition-transform duration-500 origin-center"></div>

      {isMuted ? (
        <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="relative z-10 opacity-70">
          <path d="M11 5L6 9H2v6h4l5 4V5z"></path>
          <line x1="23" y1="9" x2="17" y2="15"></line>
          <line x1="17" y1="9" x2="23" y2="15"></line>
        </svg>
      ) : (
        <div className="relative z-10 flex items-center justify-center w-full h-full">
          <div className="animate-[spin_4s_linear_infinite] flex items-center justify-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="none">
              <path d="M9 18V5l12-2v13"></path>
              <circle cx="6" cy="18" r="3"></circle>
              <circle cx="18" cy="16" r="3"></circle>
            </svg>
          </div>
          <span className="absolute top-1 right-2 text-[#E2E8F0] animate-[ping_2s_cubic-bezier(0,0,0.2,1)_infinite] opacity-60 text-[10px]">♪</span>
          <div className="absolute inset-0 rounded-full bg-[#E2E8F0] opacity-10 animate-pulse mix-blend-screen pointer-events-none"></div>
        </div>
      )}
    </button>
  );
}