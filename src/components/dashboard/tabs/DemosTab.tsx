import React from 'react';
import { Eye, Copy, Library } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useBuilderStore } from '../../../store/useBuilderStore';

interface DemosTabProps {
  onUseTemplate?: (themeId: string) => void;
}

export default function DemosTab({ onUseTemplate }: DemosTabProps) {
  const navigate = useNavigate();
  const { setMode, setConfig, config } = useBuilderStore();

  const handlePreviewTheme = (themeId: string) => {
    navigate(`/demo/${themeId}`);
  };

  return (
    <div className="animate-in fade-in duration-300">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900">Demos & Templates</h2>
        <p className="text-slate-600 mt-1">Start your next event by choosing one of our premium themes.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
        {/* Theme 1 Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 group">
          <div className="h-56 bg-slate-100 relative overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1583939411023-14783179e581?auto=format&fit=crop&w=800&q=80" 
              alt="Royal Indian Theme" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-amber-600 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                TRADITIONAL
              </span>
            </div>
            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
              <button 
                onClick={() => handlePreviewTheme('royal-indian')} 
                className="px-5 py-2.5 bg-white text-slate-900 rounded-lg flex items-center gap-2 font-semibold hover:bg-slate-50 transition-colors shadow-lg transform hover:-translate-y-0.5"
              >
                <Eye className="w-4 h-4" />
                Live Preview
              </button>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Royal Indian</h3>
            <p className="text-sm text-slate-600 mb-6 flex-1 leading-relaxed">
              A luxurious, traditional theme featuring deep reds, golds, elegant serif typography, and rich GSAP scroll animations.
            </p>
            <button 
              onClick={() => onUseTemplate?.('royal-indian')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-50 text-indigo-700 rounded-xl font-semibold hover:bg-indigo-100 transition-colors"
            >
              <Copy className="w-4 h-4" />
              Use This Template
            </button>
          </div>
        </div>

        {/* Theme 2 Card */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden flex flex-col hover:shadow-xl transition-all duration-300 group">
          <div className="h-56 bg-slate-100 relative overflow-hidden">
            <img 
              src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80" 
              alt="Modern Minimalist Theme" 
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-4 left-4">
              <span className="bg-slate-800 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                MODERN
              </span>
            </div>
            <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3 backdrop-blur-[2px]">
              <button 
                onClick={() => handlePreviewTheme('modern-minimal')} 
                className="px-5 py-2.5 bg-white text-slate-900 rounded-lg flex items-center gap-2 font-semibold hover:bg-slate-50 transition-colors shadow-lg transform hover:-translate-y-0.5"
              >
                <Eye className="w-4 h-4" />
                Live Preview
              </button>
            </div>
          </div>
          <div className="p-6 flex-1 flex flex-col">
            <h3 className="text-xl font-bold text-slate-900 mb-2">Modern Minimalist</h3>
            <p className="text-sm text-slate-600 mb-6 flex-1 leading-relaxed">
              Sleek midnight blue aesthetics with clean typography, cinematic blur effects, and smooth scroll interactions.
            </p>
            <button 
              onClick={() => onUseTemplate?.('modern-minimal')}
              className="w-full flex items-center justify-center gap-2 py-3 bg-indigo-50 text-indigo-700 rounded-xl font-semibold hover:bg-indigo-100 transition-colors"
            >
              <Copy className="w-4 h-4" />
              Use This Template
            </button>
          </div>
        </div>

        {/* Coming Soon Placeholder */}
        <div className="bg-slate-50 rounded-2xl border-2 border-dashed border-slate-200 flex flex-col items-center justify-center h-[420px] text-slate-400 group hover:bg-slate-100 hover:border-slate-300 transition-colors cursor-pointer">
          <div className="w-16 h-16 bg-white rounded-full shadow-sm flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Library className="w-8 h-8 text-slate-300 group-hover:text-slate-400" />
          </div>
          <span className="font-medium">Bohemian Chic</span>
          <span className="text-sm mt-1">Coming Soon</span>
        </div>
      </div>
    </div>
  );
}
