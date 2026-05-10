import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Check, Heart, Gift, PartyPopper, Eye, Loader2, Sparkles } from 'lucide-react';

interface CreationWizardProps {
  onCancel: () => void;
  onCreate: (data: { title: string; slug: string; category: string; theme: any }) => Promise<void>;
  initialStep?: number;
  initialThemeId?: string;
}

const CATEGORIES = [
  { id: 'wedding', label: 'Wedding', icon: Heart, color: 'bg-rose-50 text-rose-600', description: 'Royal & traditional invitations' },
  { id: 'birthday', label: 'Birthday', icon: Gift, color: 'bg-indigo-50 text-indigo-600', description: 'Fun & colorful celebrations' },
  { id: 'reception', label: 'Reception', icon: PartyPopper, color: 'bg-amber-50 text-amber-600', description: 'Sleek & modern party invites' },
];

const THEME_DETAILS: Record<string, any> = {
  'royal-indian': {
    id: 'royal-indian',
    colors: {
      primary: '#7B1113',
      secondary: '#D4AF37',
      background: '#FDFBF7',
      textPrimary: '#2C2C2C',
      textSecondary: '#5A5A5A',
      accent: '#E6C27A'
    },
    fonts: {
      heading: '"Playfair Display", serif',
      body: '"Lato", sans-serif',
      accent: '"Great Vibes", cursive'
    }
  },
  'modern-minimal': {
    id: 'modern-minimal',
    colors: {
      primary: '#020617',
      secondary: '#94A3B8',
      background: '#020617',
      textPrimary: '#F8FAFC',
      textSecondary: '#94A3B8',
      accent: '#38BDF8',
      surface: '#0F172A'
    },
    fonts: {
      heading: '"Inter", sans-serif',
      body: '"Inter", sans-serif',
      accent: '"Inter", sans-serif'
    }
  },
  'birthday-fun': {
    id: 'birthday-fun',
    colors: {
      primary: '#6366F1',
      secondary: '#EC4899',
      background: '#FFFFFF',
      textPrimary: '#1E293B',
      textSecondary: '#64748B',
      accent: '#F59E0B'
    },
    fonts: {
      heading: '"Outfit", sans-serif',
      body: '"Outfit", sans-serif',
      accent: '"Outfit", sans-serif'
    }
  }
};

const THEMES = [
  { id: 'royal-indian', label: 'Royal Indian', category: 'wedding', image: 'https://images.unsplash.com/photo-1583939411023-14783179e581?auto=format&fit=crop&w=800&q=80', previewUrl: '/demo/royal-indian' },
  { id: 'modern-minimal', label: 'Modern Minimal', category: 'wedding', image: 'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=800&q=80', previewUrl: '/demo/modern-minimal' },
  { id: 'birthday-fun', label: 'Birthday Fun', category: 'birthday', image: 'https://images.unsplash.com/photo-1530103862676-fa392231633a?auto=format&fit=crop&w=800&q=80', previewUrl: '/demo/birthday-fun' },
];

export default function CreationWizard({ onCancel, onCreate, initialStep = 1, initialThemeId }: CreationWizardProps) {
  const [step, setStep] = useState(initialStep);
  const [selectedCategory, setSelectedCategory] = useState(() => {
    if (initialThemeId) {
      const theme = THEMES.find(t => t.id === initialThemeId);
      return theme ? theme.category : 'wedding';
    }
    return 'wedding';
  });
  const [selectedThemeId, setSelectedThemeId] = useState(initialThemeId || 'royal-indian');
  const [title, setTitle] = useState('');
  const [slug, setSlug] = useState('');
  const [creating, setCreating] = useState(false);

  const filteredThemes = THEMES.filter(t => t.category === selectedCategory);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setCreating(true);
    
    // Get full theme object including colors
    const themeConfig = THEME_DETAILS[selectedThemeId] || THEME_DETAILS['royal-indian'];
    
    await onCreate({ 
      title, 
      slug, 
      category: selectedCategory, 
      theme: themeConfig 
    });
    setCreating(false);
  };

  return (
    <div className="max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500 py-12 px-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-12">
        <button 
          onClick={onCancel}
          className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
          Back to Dashboard
        </button>
        <div className="flex items-center gap-3">
          {[1, 2, 3].map((i) => (
            <div 
              key={i} 
              className={`h-2 rounded-full transition-all duration-300 ${
                step === i ? 'w-12 bg-indigo-600' : 'w-2 bg-slate-200'
              }`}
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Left Side: Instructions */}
        <div className="lg:col-span-4">
          <div className="sticky top-8">
            <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-xl shadow-indigo-200">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-black text-slate-900 leading-tight mb-4">
              {step === 1 && "What's the occasion?"}
              {step === 2 && "Pick your style"}
              {step === 3 && "Almost there!"}
            </h1>
            <p className="text-slate-500 text-lg leading-relaxed">
              {step === 1 && "Tell us what you're celebrating so we can suggest the best themes."}
              {step === 2 && "Select a premium theme. You can preview each one before deciding."}
              {step === 3 && "Give your event a beautiful title and a unique web address."}
            </p>
          </div>
        </div>

        {/* Right Side: Step Content */}
        <div className="lg:col-span-8 bg-white rounded-[40px] p-8 lg:p-12 border border-slate-100 shadow-xl shadow-slate-200/50 min-h-[500px] flex flex-col">
          {step === 1 && (
            <div className="grid grid-cols-1 gap-4 animate-in fade-in slide-in-from-right-4">
              {CATEGORIES.map((cat) => {
                const Icon = cat.icon;
                const isActive = selectedCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedCategory(cat.id);
                      // Set default theme for category
                      const firstTheme = THEMES.find(t => t.category === cat.id);
                      if (firstTheme) setSelectedThemeId(firstTheme.id);
                    }}
                    className={`flex items-center p-6 rounded-3xl border-2 transition-all text-left group ${
                      isActive 
                        ? 'border-indigo-600 bg-indigo-50/30' 
                        : 'border-slate-100 hover:border-indigo-200 bg-white'
                    }`}
                  >
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mr-6 transition-transform group-hover:scale-110 ${cat.color}`}>
                      <Icon className="w-8 h-8" />
                    </div>
                    <div className="flex-1">
                      <h4 className={`text-xl font-bold ${isActive ? 'text-indigo-600' : 'text-slate-900'}`}>{cat.label}</h4>
                      <p className="text-slate-500 text-sm">{cat.description}</p>
                    </div>
                    {isActive && <Check className="w-6 h-6 text-indigo-600" />}
                  </button>
                );
              })}
            </div>
          )}

          {step === 2 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-right-4 overflow-y-auto max-h-[500px] pr-2 custom-scrollbar">
              {filteredThemes.map((theme) => {
                const isActive = selectedThemeId === theme.id;
                return (
                  <div
                    key={theme.id}
                    className={`relative flex flex-col rounded-3xl overflow-hidden border-2 transition-all group cursor-pointer ${
                      isActive ? 'border-indigo-600 ring-4 ring-indigo-50' : 'border-slate-100'
                    }`}
                    onClick={() => setSelectedThemeId(theme.id)}
                  >
                    <div className="h-48 bg-slate-100 overflow-hidden relative">
                      <img src={theme.image} alt={theme.label} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-all flex items-center justify-center gap-3 backdrop-blur-sm">
                        <button 
                          onClick={(e) => { e.stopPropagation(); window.open(theme.previewUrl, '_blank'); }}
                          className="px-4 py-2 bg-white text-slate-900 rounded-xl flex items-center gap-2 font-bold text-sm hover:bg-slate-50 transition-colors shadow-lg"
                        >
                          <Eye className="w-4 h-4" />
                          Preview
                        </button>
                      </div>
                      {isActive && (
                        <div className="absolute top-4 right-4 bg-indigo-600 text-white p-1.5 rounded-full shadow-lg z-10">
                          <Check className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                    <div className="p-4 bg-white">
                      <span className={`text-lg font-bold ${isActive ? 'text-indigo-600' : 'text-slate-900'}`}>{theme.label}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4">
              <div>
                <label className="block text-sm font-black text-slate-700 uppercase tracking-widest mb-3">Event Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. My Royal Wedding"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="w-full px-6 py-5 rounded-[24px] border-2 border-slate-100 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all text-xl font-bold bg-slate-50/50"
                />
              </div>
              <div>
                <label className="block text-sm font-black text-slate-700 uppercase tracking-widest mb-3">Custom URL Slug</label>
                <div className="flex items-center bg-slate-50/50 rounded-[24px] border-2 border-slate-100 focus-within:ring-4 focus-within:ring-indigo-500/10 focus-within:border-indigo-500 transition-all overflow-hidden">
                  <span className="pl-6 py-5 text-slate-400 font-mono text-xl font-bold">/</span>
                  <input
                    type="text"
                    required
                    placeholder="my-event-link"
                    value={slug}
                    onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, '-'))}
                    className="w-full px-2 py-5 bg-transparent focus:outline-none font-mono text-xl font-bold"
                  />
                </div>
                <p className="mt-3 text-sm text-slate-400 italic">Your guests will access your invite at eventbuilder.com/{slug || '...'}</p>
              </div>
            </div>
          )}

          {/* Nav */}
          <div className="mt-auto pt-10 flex gap-4">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-8 py-4 border-2 border-slate-100 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2"
              >
                <ChevronLeft className="w-5 h-5" />
                Back
              </button>
            )}
            {step < 3 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={step === 2 && !selectedThemeId}
                className="flex-1 px-10 py-4 bg-slate-900 text-white rounded-2xl font-black hover:bg-indigo-600 transition-all flex items-center justify-center gap-3 shadow-xl shadow-slate-200 disabled:opacity-50 text-lg"
              >
                Next Step
                <ChevronRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={creating || !title || !slug}
                className="flex-1 px-10 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-xl shadow-indigo-100 disabled:opacity-50 text-lg"
              >
                {creating ? <Loader2 className="w-6 h-6 animate-spin" /> : <Sparkles className="w-6 h-6" />}
                Create Invitation
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
