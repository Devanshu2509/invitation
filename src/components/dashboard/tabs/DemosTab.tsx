import React from 'react';
import { Eye, Copy, Library } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBuilderStore } from '../../../store/useBuilderStore';

interface DemosTabProps {
  onUseTemplate?: (themeId: string) => void;
}

const THEMES = [
  {
    id: 'royal-indian',
    name: 'Royal Indian',
    badge: 'TRADITIONAL',
    badgeColor: 'bg-amber-600',
    image: 'https://images.unsplash.com/photo-1583939411023-14783179e581?auto=format&fit=crop&w=800&q=80',
    description: 'A luxurious, traditional theme featuring deep reds, golds, elegant serif typography, and rich GSAP scroll animations.'
  },
  {
    id: 'modern-minimal',
    name: 'Modern Minimalist',
    badge: 'MODERN',
    badgeColor: 'bg-slate-800',
    image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80',
    description: 'Sleek midnight blue aesthetics with clean typography, cinematic blur effects, and smooth scroll interactions.'
  },
  {
    id: 'sophisticated-reception',
    name: 'Sophisticated Reception',
    badge: 'ELEGANT',
    badgeColor: 'bg-indigo-900',
    image: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=800&q=80',
    description: 'Midnight blue and champagne tones with crisp typography and subtle decorative elements for a high-end feel.'
  },
  {
    id: 'aesthetic-birthday',
    name: 'Aesthetic Birthday',
    badge: 'MINIMAL',
    badgeColor: 'bg-emerald-800',
    image: 'https://images.unsplash.com/photo-1530103862676-fa392231633a?auto=format&fit=crop&w=800&q=80',
    description: 'Modern organic minimalism with soft pastel "blob" gradients and soothing, earthy color palettes.'
  }
];

export default function DemosTab({ onUseTemplate }: DemosTabProps) {
  const navigate = useNavigate();
  // Removed setMode, setConfig, config if they aren't used to prevent unused variable warnings, 
  // but kept useBuilderStore hook import if you need them later.
  
  const handlePreviewTheme = (themeId: string) => {
    navigate(`/demo/${themeId}`);
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="text-3xl font-black text-slate-900">Demos & Templates</h2>
        <p className="text-slate-500 mt-1 font-medium">Start your next event by choosing one of our premium themes.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-10">
        {THEMES.map((theme) => (
          <div key={theme.id} className="bg-white rounded-[40px] border border-slate-50 shadow-sm overflow-hidden flex flex-col hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 group">
            <div className="h-64 bg-slate-100 relative overflow-hidden">
              <img 
                src={theme.image} 
                alt={theme.name} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute top-6 left-6">
                <span className={`${theme.badgeColor} text-white text-[10px] font-black tracking-widest px-4 py-2 rounded-full shadow-lg uppercase`}>
                  {theme.badge}
                </span>
              </div>
              <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-center justify-center gap-3 backdrop-blur-sm">
                <button 
                  onClick={() => handlePreviewTheme(theme.id)} 
                  className="px-8 py-3 bg-white text-slate-900 rounded-[18px] flex items-center gap-2 font-black text-sm hover:bg-slate-50 transition-all shadow-xl transform hover:scale-105"
                >
                  <Eye className="w-5 h-5" />
                  Live Preview
                </button>
              </div>
            </div>
            <div className="p-8 flex-1 flex flex-col">
              <h3 className="text-2xl font-black text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">{theme.name}</h3>
              <p className="text-slate-500 mb-10 flex-1 leading-relaxed font-medium">
                {theme.description}
              </p>
              <button 
                onClick={() => onUseTemplate?.(theme.id)}
                className="w-full flex items-center justify-center gap-3 py-4 bg-indigo-50 text-indigo-700 rounded-[20px] font-black hover:bg-indigo-600 hover:text-white transition-all text-sm"
              >
                <Copy className="w-5 h-5" />
                Use This Template
              </button>
            </div>
          </div>
        ))}

        {/* Dynamic Empty State for Future Themes */}
        <div className="bg-slate-50/50 rounded-[40px] border-2 border-dashed border-slate-200 flex flex-col items-center justify-center min-h-[450px] text-slate-400 group hover:bg-slate-100 hover:border-slate-300 transition-all cursor-pointer">
          <div className="w-20 h-20 bg-white rounded-[32px] shadow-sm flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-12 transition-all">
            <Library className="w-10 h-10 text-slate-300 group-hover:text-indigo-400" />
          </div>
          <span className="font-black uppercase tracking-widest text-xs">More Designs</span>
          <span className="text-sm mt-2 opacity-60">Coming Soon</span>
        </div>
      </div>
    </div>
  );
}