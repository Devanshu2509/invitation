import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { 
  Users, 
  Layout, 
  Trash2, 
  RefreshCcw, 
  BarChart3, 
  ShieldCheck,
  ChevronLeft,
  ExternalLink,
  Search,
  Filter
} from 'lucide-react';

export default function AdminPage() {
  const [stats, setStats] = useState<any>(null);
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchAdminData();
  }, []);

  const fetchAdminData = async () => {
    try {
      setLoading(true);
      const [statsRes, eventsRes] = await Promise.all([
        api.get('/api/admin/stats'),
        api.get('/api/admin/events')
      ]);
      setStats(statsRes.data);
      setEvents(eventsRes.data);
      setError(null);
    } catch (err: any) {
      console.error('Admin fetch error:', err);
      setError(err.response?.data?.detail || 'Failed to fetch admin data. Are you an admin?');
    } finally {
      setLoading(false);
    }
  };

  const handleRestore = async (id: string) => {
    try {
      await api.post(`/api/admin/events/${id}/restore`);
      fetchAdminData(); // Refresh
    } catch (err) {
      alert('Failed to restore event');
    }
  };

  const filteredEvents = events.filter(e => 
    e.title.toLowerCase().includes(search.toLowerCase()) || 
    e.slug.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin"></div>
          <p className="text-slate-500 font-bold uppercase tracking-widest text-xs">Loading Admin Vault...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-white rounded-3xl p-8 shadow-xl text-center border border-rose-100">
          <div className="w-16 h-16 bg-rose-50 text-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-slate-900 mb-2">Access Denied</h2>
          <p className="text-slate-500 mb-8">{error}</p>
          <button 
            onClick={() => navigate('/dashboard')}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all flex items-center justify-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            Back to Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50/50 p-6 md:p-12">
      <div className="max-w-7xl mx-auto space-y-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-indigo-600 rounded-lg text-white shadow-lg shadow-indigo-200">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <h1 className="text-3xl font-black text-slate-900 tracking-tight">Admin Intelligence</h1>
            </div>
            <p className="text-slate-500 font-medium">Monitoring platform engagement and data integrity.</p>
          </div>
          <button 
            onClick={() => navigate('/dashboard')}
            className="px-6 py-3 bg-white border border-slate-200 text-slate-600 rounded-2xl font-bold hover:bg-slate-50 transition-all flex items-center gap-2 shadow-sm"
          >
            <ChevronLeft className="w-4 h-4" />
            Exit Admin
          </button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <StatCard title="Total Invitations" value={stats?.total_events} icon={<Layout className="w-5 h-5" />} color="bg-indigo-600" />
          <StatCard title="Active Experience" value={stats?.active_events} icon={<BarChart3 className="w-5 h-5" />} color="bg-emerald-500" />
          <StatCard title="Archived (Soft Delete)" value={stats?.deleted_events} icon={<Trash2 className="w-5 h-5" />} color="bg-rose-500" />
          <StatCard title="Total Creators" value={stats?.total_users || 'N/A'} icon={<Users className="w-5 h-5" />} color="bg-amber-500" />
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-[40px] border border-slate-100 shadow-xl shadow-slate-200/50 overflow-hidden">
          <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <h2 className="text-xl font-black text-slate-900">All Invitations</h2>
            <div className="flex items-center gap-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="Search by title or slug..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-11 pr-6 py-3 bg-slate-50 border-none rounded-2xl text-sm font-medium focus:ring-2 focus:ring-indigo-500/20 w-full md:w-64 outline-none transition-all"
                />
              </div>
              <button className="p-3 bg-slate-50 text-slate-400 rounded-2xl hover:text-indigo-600 transition-colors">
                <Filter className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50">
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest pl-10">Experience</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Type</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest">Created</th>
                  <th className="p-6 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right pr-10">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredEvents.map((event) => (
                  <tr key={event.id} className="hover:bg-slate-50/30 transition-colors group">
                    <td className="p-6 pl-10">
                      <div className="flex flex-col">
                        <span className="font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{event.title}</span>
                        <span className="text-xs text-slate-400 font-mono">/{event.slug}</span>
                      </div>
                    </td>
                    <td className="p-6">
                      <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                        {event.event_type}
                      </span>
                    </td>
                    <td className="p-6">
                      {event.is_active ? (
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse"></div>
                          <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Live</span>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <div className="w-1.5 h-1.5 bg-slate-300 rounded-full"></div>
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Archived</span>
                        </div>
                      )}
                    </td>
                    <td className="p-6">
                      <span className="text-xs font-medium text-slate-500">
                        {new Date(event.created_at).toLocaleDateString()}
                      </span>
                    </td>
                    <td className="p-6 text-right pr-10">
                      <div className="flex items-center justify-end gap-2">
                        <a 
                          href={`/${event.slug}`} 
                          target="_blank" 
                          className="p-2.5 text-slate-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-xl transition-all"
                          title="View Live"
                        >
                          <ExternalLink className="w-4 h-4" />
                        </a>
                        {!event.is_active && (
                          <button 
                            onClick={() => handleRestore(event.id)}
                            className="p-2.5 text-emerald-500 hover:bg-emerald-50 rounded-xl transition-all flex items-center gap-2 font-bold text-xs"
                            title="Restore Invitation"
                          >
                            <RefreshCcw className="w-4 h-4" />
                            Restore
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredEvents.length === 0 && (
            <div className="p-20 text-center">
              <p className="text-slate-400 font-medium">No invitations found matching your criteria.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon, color }: any) {
  return (
    <div className="bg-white p-8 rounded-[32px] border border-slate-50 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
      <div className="flex items-center justify-between mb-6">
        <div className={`p-3 ${color} text-white rounded-2xl shadow-lg`}>
          {icon}
        </div>
        <span className="text-slate-300">
          <BarChart3 className="w-4 h-4" />
        </span>
      </div>
      <div>
        <p className="text-3xl font-black text-slate-900 mb-1">{value}</p>
        <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">{title}</p>
      </div>
    </div>
  );
}
