import React, { useState } from 'react';
import { ThemeProvider } from '../core/ThemeProvider';
import { EventRenderer } from '../core/EventRenderer';
import { useBuilderStore } from '../store/useBuilderStore';
import { useNavigate } from 'react-router-dom';
import { Save, ChevronLeft, Loader2, CheckCircle } from 'lucide-react';
import api from '../services/api';

export default function LiveEvent() {
  const navigate = useNavigate();
  const { config, mode, setMode, activeEventId } = useBuilderStore();
  const [saving, setSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = async () => {
    if (!activeEventId) return;
    setSaving(true);
    try {
      await api.put(`/api/events/${activeEventId}`, {
        title: config.title,
        slug: config.slug,
        config: config
      });
      setShowSuccess(true);
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to save event:', err);
      alert('Failed to save changes.');
    } finally {
      setSaving(false);
    }
  };

  const handleExit = () => {
    setMode('live');
    navigate('/dashboard');
  };

  return (
    <ThemeProvider>
      <div className="relative">
        {/* Builder Toolbar */}
        {mode === 'builder' && (
          <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] w-full max-w-2xl px-4">
            <div className="bg-slate-900/90 backdrop-blur-md border border-slate-700/50 rounded-2xl p-3 flex items-center justify-between shadow-2xl">
              <div className="flex items-center gap-3">
                <button 
                  onClick={handleExit}
                  className="p-2 hover:bg-slate-800 rounded-lg text-slate-400 hover:text-white transition-colors"
                  title="Back to Dashboard"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="h-6 w-px bg-slate-700 mx-1"></div>
                <div>
                  <h3 className="text-white text-sm font-bold truncate max-w-[200px]">{config.title}</h3>
                  <p className="text-[10px] text-slate-400 font-mono">Editing Mode</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                {showSuccess && (
                  <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 rounded-lg text-xs font-medium animate-in fade-in slide-in-from-top-2">
                    <CheckCircle className="w-3.5 h-3.5" />
                    Changes Saved
                  </div>
                )}
                <button
                  onClick={handleSave}
                  disabled={saving}
                  className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl font-bold text-sm hover:bg-indigo-500 transition-all shadow-lg shadow-indigo-500/20 disabled:opacity-70"
                >
                  {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        )}

        <EventRenderer />
      </div>
    </ThemeProvider>
  );
}
