import React from 'react';
import { Heart } from 'lucide-react';

export const Loading = ({ message = 'Preparing your experience...', fullScreen = true }: { message?: string, fullScreen?: boolean }) => {
  return (
    <div className={`${fullScreen ? 'fixed' : 'absolute'} inset-0 z-[1000] flex flex-col items-center justify-center bg-white/80 backdrop-blur-md transition-all duration-500 rounded-inherit`}>
      <div className="relative">
        {/* Animated Outer Ring */}
        <div className="w-24 h-24 border-4 border-indigo-100 rounded-full"></div>
        <div className="absolute top-0 left-0 w-24 h-24 border-4 border-t-indigo-600 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin"></div>
        
        {/* Inner Pulsing Core */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center animate-pulse shadow-inner">
             {/* Logo / Icon - using a Lotus-like shape or Heart */}
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-indigo-600">
                <path d="M12 21C12 21 4 15 4 9C4 5.5 7 2.5 10.5 2.5C12.2 2.5 13.8 3.5 14.5 5C15.2 3.5 16.8 2.5 18.5 2.5C22 2.5 25 5.5 25 9C25 15 17 21 17 21" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 21L12 12" strokeLinecap="round"/>
                <circle cx="12" cy="12" r="3" fill="currentColor" fillOpacity="0.2"/>
             </svg>
          </div>
        </div>
      </div>

      {/* Message */}
      <div className="mt-8 text-center">
        <h3 className="text-sm font-black text-slate-900 uppercase tracking-[0.3em] animate-pulse">Aamantran</h3>
        <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-2">{message}</p>
      </div>

      {/* Bottom decorative line */}
      <div className="absolute bottom-12 w-16 h-[1px] bg-gradient-to-r from-transparent via-slate-200 to-transparent"></div>
    </div>
  );
};

export const SectionLoader = ({ type = 'section' }: { type?: string }) => {
  return (
    <div className="w-full h-48 flex flex-col items-center justify-center bg-slate-50/30 rounded-[40px] border border-dashed border-slate-100 my-4 animate-in fade-in duration-700">
      <div className="relative mb-4">
        <div className="w-12 h-12 border-2 border-indigo-100 rounded-full"></div>
        <div className="absolute top-0 left-0 w-12 h-12 border-2 border-t-indigo-500 border-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Designing {type}...</p>
    </div>
  );
};
