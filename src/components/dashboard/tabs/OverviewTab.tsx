import React, { useEffect, useState } from 'react';
import { 
  BarChart3, 
  Layout, 
  Users, 
  Plus, 
  Zap, 
  ArrowRight,
  Sparkles,
  Heart
} from 'lucide-react';
import api from '../../../services/api';

export default function OverviewTab({ onNewEvent }: { onNewEvent: () => void }) {
  const [stats, setStats] = useState({ total: 0, active: 0 });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/api/events/');
        const events = response.data;
        setStats({
          total: events.length,
          active: events.filter((e: any) => e.is_active).length
        });
      } catch (err) {
        console.error('Failed to fetch stats:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="animate-in fade-in duration-500">
      {/* Welcome Section */}
      <div className="mb-12 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-4xl font-black text-slate-900 tracking-tight">Welcome back!</h2>
          <p className="text-slate-500 mt-2 font-medium text-lg">Here's what's happening with your premium invitations.</p>
        </div>
        <button 
          onClick={onNewEvent}
          className="flex items-center justify-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 font-black"
        >
          <Plus className="w-6 h-6" />
          Create New Event
        </button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
        <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm hover:shadow-xl transition-all">
          <div className="w-14 h-14 bg-indigo-50 text-indigo-600 rounded-[20px] flex items-center justify-center mb-6">
            <Layout className="w-7 h-7" />
          </div>
          <p className="text-4xl font-black text-slate-900 mb-1">{stats.total}</p>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Invitations</p>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm hover:shadow-xl transition-all">
          <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-[20px] flex items-center justify-center mb-6">
            <Zap className="w-7 h-7" />
          </div>
          <p className="text-4xl font-black text-slate-900 mb-1">{stats.active}</p>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Active Links</p>
        </div>

        <div className="bg-white p-8 rounded-[40px] border border-slate-50 shadow-sm hover:shadow-xl transition-all relative overflow-hidden">
          <div className="absolute top-4 right-4 bg-amber-100 text-amber-700 px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">Premium</div>
          <div className="w-14 h-14 bg-amber-50 text-amber-600 rounded-[20px] flex items-center justify-center mb-6">
            <Users className="w-7 h-7" />
          </div>
          <p className="text-4xl font-black text-slate-900 mb-1">1.2k</p>
          <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Guest Visits</p>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Featured Template */}
        <div className="lg:col-span-7 bg-slate-900 rounded-[48px] p-10 text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-600/20 blur-[80px] rounded-full group-hover:bg-indigo-600/40 transition-all duration-700"></div>
          <div className="relative z-10 flex flex-col h-full">
            <div className="flex items-center gap-2 mb-6">
              <Sparkles className="w-5 h-5 text-amber-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.3em] text-indigo-300">Staff Pick</span>
            </div>
            <h3 className="text-4xl font-black mb-4 leading-tight">Royal Indian <br/> Wedding Theme</h3>
            <p className="text-slate-400 font-medium mb-10 max-w-md">
              Experience our most popular theme featuring traditional GSAP animations and a rich color palette.
            </p>
            <div className="mt-auto">
              <button className="flex items-center gap-3 px-8 py-4 bg-white text-slate-900 rounded-2xl font-black hover:bg-indigo-50 transition-all">
                Try this template
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="lg:col-span-5 bg-white rounded-[48px] border border-slate-50 p-10 flex flex-col shadow-sm">
          <h3 className="text-2xl font-black text-slate-900 mb-8">Design Tips</h3>
          <div className="space-y-6 flex-1">
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-sm mb-1">Add Music</h4>
                <p className="text-slate-400 text-xs font-medium leading-relaxed">Persist the emotion with a beautiful background track. Try classic Indian instruments.</p>
              </div>
            </div>
            <div className="flex gap-5">
              <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-2xl flex items-center justify-center shrink-0">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-black text-slate-900 text-sm mb-1">Check Analytics</h4>
                <p className="text-slate-400 text-xs font-medium leading-relaxed">See how many guests have viewed your digital invitation in real-time.</p>
              </div>
            </div>
          </div>
          <div className="mt-10 p-6 bg-slate-50 rounded-3xl border border-slate-100/50">
             <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Need help?</p>
             <button className="text-indigo-600 font-bold text-sm flex items-center gap-2 hover:underline">
               Chat with our team
               <ArrowRight className="w-4 h-4" />
             </button>
          </div>
        </div>
      </div>
    </div>
  );
}
