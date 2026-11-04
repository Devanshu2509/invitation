import { Mandala } from './Ornaments';

export const Loading = ({ message = 'Preparing your experience', fullScreen = true }: { message?: string, fullScreen?: boolean }) => {
  return (
    <div className={`${fullScreen ? 'fixed' : 'absolute'} inset-0 z-[1000] flex flex-col items-center justify-center bg-ivory/90 backdrop-blur-sm font-body`}>
      <div className="relative w-24 h-24">
        <Mandala className="absolute inset-0 w-full h-full text-gold/70 animate-[spin_8s_linear_infinite]" petals={16} />
        <Mandala className="absolute inset-5 w-14 h-14 text-maroon/70 animate-[spin_6s_linear_infinite_reverse]" petals={8} />
      </div>

      <div className="mt-8 text-center">
        <p className="font-display text-2xl text-maroon tracking-wide">Aamantran</p>
        <p className="text-[0.65rem] text-ink-soft tracking-[0.26em] uppercase mt-2">{message}</p>
      </div>
    </div>
  );
};

export const SectionLoader = ({ type = 'section' }: { type?: string }) => {
  return (
    <div className="w-full h-48 flex flex-col items-center justify-center my-4">
      <div className="relative mb-4">
        <div className="w-12 h-12 border-2 border-slate-200 rounded-full"></div>
        <div className="absolute top-0 left-0 w-12 h-12 border-2 border-t-slate-500 border-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Loading {type}...</p>
    </div>
  );
};
