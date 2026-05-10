import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Sparkles, 
  Palette, 
  MonitorSmartphone, 
  Zap, 
  Heart, 
  Send, 
  Gift, 
  Users, 
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock
} from 'lucide-react';
import { useAuthStore } from '../store/useAuthStore';

export default function Home() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();

  const getInitial = () => {
    if (user?.email) return user.email[0].toUpperCase();
    return 'U';
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Premium Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-xl border-b border-slate-100">
        <div className="flex items-center justify-between px-6 md:px-12 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-2 group cursor-pointer" onClick={() => navigate('/')}>
            <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-200 group-hover:rotate-12 transition-transform duration-300">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-black text-slate-900 tracking-tight">Aamantran</span>
          </div>

          <div className="hidden md:flex items-center gap-10">
            <a href="#features" className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Themes</a>
            <a href="#how-it-works" className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">How it works</a>
            <a href="#pricing" className="text-sm font-bold text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">Pricing</a>
          </div>

          <div className="flex items-center gap-4">
            {isAuthenticated ? (
              <Link 
                to="/dashboard" 
                className="flex items-center gap-3 group px-1 py-1 pr-4 bg-slate-50 rounded-full border border-slate-100 hover:border-indigo-200 hover:bg-white transition-all shadow-sm"
              >
                <div className="w-9 h-9 bg-indigo-600 text-white rounded-full flex items-center justify-center font-black shadow-md shadow-indigo-100 group-hover:scale-105 transition-transform">
                  {getInitial()}
                </div>
                <span className="text-xs font-black text-slate-600 uppercase tracking-widest hidden sm:inline">Go to Dashboard</span>
              </Link>
            ) : (
              <>
                <Link to="/login" className="hidden sm:inline text-sm font-black text-slate-500 hover:text-indigo-600 transition-colors uppercase tracking-widest">
                  Login
                </Link>
                <Link to="/signup" className="px-6 py-3 text-sm font-black text-white bg-indigo-600 rounded-2xl hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 hover:-translate-y-0.5 uppercase tracking-widest">
                  Create Yours
                </Link>
              </>
            )}
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative pt-48 pb-32 px-6 overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-indigo-50 rounded-full blur-[120px] opacity-60 animate-pulse"></div>
          <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-rose-50 rounded-full blur-[120px] opacity-60 animate-pulse transition-all duration-1000 delay-500"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em] mb-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <Sparkles className="w-3 h-3" />
            Invite with Magic
          </div>
          
          <h1 className="text-5xl md:text-8xl font-black tracking-tighter text-slate-900 mb-8 leading-[1.05] animate-in fade-in slide-in-from-bottom-8 duration-700 delay-100">
            Beautiful Invites <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 bg-300% animate-gradient">
              Built in Minutes.
            </span>
          </h1>
          
          <p className="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl mx-auto font-medium leading-relaxed animate-in fade-in slide-in-from-bottom-12 duration-700 delay-200">
            Ditch the boring PDFs. Create a premium, interactive experience for your wedding, birthday, or party that your guests will actually love.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-in fade-in slide-in-from-bottom-16 duration-700 delay-300">
            <Link to={isAuthenticated ? "/dashboard" : "/signup"} className="w-full sm:w-auto px-10 py-5 text-lg font-black text-white bg-indigo-600 rounded-[28px] shadow-2xl shadow-indigo-200 hover:bg-indigo-700 hover:scale-105 transition-all uppercase tracking-widest flex items-center justify-center gap-3 group">
              Start Building Now
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <button className="w-full sm:w-auto px-10 py-5 text-lg font-black text-slate-700 bg-white border-2 border-slate-100 rounded-[28px] hover:bg-slate-50 hover:border-slate-200 transition-all uppercase tracking-widest">
              See Live Demo
            </button>
          </div>

          {/* Feature Badge Grid */}
          <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 max-w-4xl mx-auto opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-5 h-5 text-indigo-600" />
              <span className="text-[10px] font-black uppercase tracking-widest">Secure RSVP</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Palette className="w-5 h-5 text-indigo-600" />
              <span className="text-[10px] font-black uppercase tracking-widest">Custom Themes</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Clock className="w-5 h-5 text-indigo-600" />
              <span className="text-[10px] font-black uppercase tracking-widest">Live in 5 Min</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <MonitorSmartphone className="w-5 h-5 text-indigo-600" />
              <span className="text-[10px] font-black uppercase tracking-widest">Mobile Ready</span>
            </div>
          </div>
        </div>
      </header>

      {/* Visual Showcase */}
      <section id="features" className="py-32 bg-slate-50/50 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 space-y-8">
              <div className="inline-block px-4 py-2 bg-indigo-100 text-indigo-700 rounded-xl text-[10px] font-black uppercase tracking-widest">
                Real-Time Editor
              </div>
              <h2 className="text-4xl md:text-6xl font-black text-slate-900 tracking-tight leading-tight">
                Design like a pro, <br/>
                <span className="text-indigo-600">no code required.</span>
              </h2>
              <p className="text-xl text-slate-500 leading-relaxed">
                Our powerful drag-and-drop editor gives you full control. Change colors, swap photos, add background music, and watch your changes happen instantly.
              </p>
              
              <ul className="space-y-4">
                {[
                  "Choose from Royal, Minimal, or Fun themes",
                  "Personalize every word and every image",
                  "Add background music to set the mood",
                  "Integrated Google Maps for venues"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-slate-700 font-bold">
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex-1 relative">
              <div className="bg-white rounded-[40px] shadow-2xl border border-slate-100 p-4 transform rotate-2 hover:rotate-0 transition-transform duration-700">
                <img 
                  src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1200&q=80" 
                  alt="Editor Preview" 
                  className="rounded-[32px] w-full shadow-inner"
                />
                {/* Floating UI Elements */}
                <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-50 animate-bounce transition-all duration-3000">
                  <Palette className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="absolute -bottom-6 -right-6 bg-indigo-600 p-4 rounded-2xl shadow-xl text-white animate-pulse">
                  <Users className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-20 tracking-tight">
            An invite for every <br/> <span className="text-indigo-600">special moment.</span>
          </h2>
          
          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: Heart, title: "Weddings", desc: "Traditional or modern, make your big day unforgettable.", color: "bg-rose-50 text-rose-600" },
              { icon: Gift, title: "Birthdays", desc: "Fun, vibrant designs to get the party started.", color: "bg-indigo-50 text-indigo-600" },
              { icon: Zap, title: "Parties", desc: "Sleek invitations for receptions, galas, and more.", color: "bg-amber-50 text-amber-600" }
            ].map((cat, i) => (
              <div key={i} className="group p-10 rounded-[48px] bg-slate-50 border border-transparent hover:border-indigo-100 hover:bg-white hover:shadow-2xl transition-all duration-500 text-center">
                <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mx-auto mb-8 transition-transform group-hover:scale-110 group-hover:rotate-6 ${cat.color}`}>
                  <cat.icon className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{cat.title}</h3>
                <p className="text-slate-500 font-medium leading-relaxed">{cat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Footer */}
      <footer className="py-24 bg-slate-900 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
           <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-600 rounded-full blur-[150px]"></div>
           <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600 rounded-full blur-[150px]"></div>
        </div>
        
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h2 className="text-4xl md:text-7xl font-black mb-8 tracking-tighter">
            Ready to wow your guests?
          </h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto font-medium">
            Join thousands of people who have created beautiful digital experiences with Aamantran.
          </p>
          
          <Link to="/signup" className="inline-flex items-center gap-4 px-12 py-6 bg-indigo-600 text-white rounded-[32px] text-xl font-black hover:bg-indigo-700 hover:scale-105 transition-all shadow-2xl shadow-indigo-900/40 uppercase tracking-widest">
            Create Your Invitation
            <Send className="w-6 h-6" />
          </Link>
          
          <div className="mt-20 pt-12 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-2">
              <Sparkles className="w-6 h-6 text-indigo-400" />
              <span className="text-xl font-black text-white tracking-tight">Aamantran</span>
            </div>
            <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">
              &copy; 2026 Aamantran. All Rights Reserved.
            </p>
            <div className="flex gap-6">
              {["Twitter", "Instagram", "Support"].map((link, i) => (
                <a key={i} href="#" className="text-xs font-black text-slate-500 hover:text-white transition-colors uppercase tracking-widest">{link}</a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
