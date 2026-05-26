import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import api from '../services/api';
import { Sparkles, Mail, Lock, Loader2, ArrowRight, CheckCircle2, AlertCircle, Heart, Star, Zap, Eye, EyeOff } from 'lucide-react';

export default function Auth() {
  const navigate = useNavigate();
  const location = useLocation();
  const login = useAuthStore((state) => state.login);
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);
  
  const [isLogin, setIsLogin] = useState(location.pathname === '/login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  useEffect(() => {
    setIsLogin(location.pathname === '/login');
  }, [location.pathname]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccessMsg('');
    setLoading(true);

    try {
      const endpoint = isLogin ? '/api/auth/login' : '/api/auth/signup';
      const response = await api.post(endpoint, { email, password });
      
      if (response.status === 202) {
        setSuccessMsg(response.data.message);
        return;
      }
      
      const { access_token, refresh_token, user_id } = response.data;
      login({ id: user_id, email }, access_token, refresh_token);
      navigate('/dashboard');
    } catch (err: any) {
      console.error(err);
      setError(err.response?.data?.detail || 'Authentication failed. Please check your credentials.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans selection:bg-indigo-100 selection:text-indigo-900">
      {/* Left Side: Illustration & Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-slate-900 relative overflow-hidden items-center justify-center p-12">
        {/* Abstract Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full opacity-20">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-indigo-600 rounded-full blur-[120px] animate-pulse"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] bg-rose-600 rounded-full blur-[120px] animate-pulse delay-1000"></div>
        </div>
        
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-white/10 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/20">
              <Sparkles className="w-6 h-6 text-indigo-400" />
            </div>
            <span className="text-2xl font-black text-white tracking-tight">Aamantran</span>
          </div>
          
          <h1 className="text-5xl font-black text-white leading-tight mb-6">
            Create invitations that <span className="text-indigo-400">WOW</span> your guests.
          </h1>
          <p className="text-slate-400 text-xl font-medium mb-12 leading-relaxed">
            The world's most sophisticated platform for digital event invitations. Premium, interactive, and completely unique.
          </p>
          
          <div className="space-y-6">
            {[
              { icon: Heart, text: "Agency-quality premium themes", color: "text-rose-400" },
              { icon: Zap, text: "Live real-time builder", color: "text-indigo-400" },
              { icon: Star, text: "Custom music & GSAP animations", color: "text-amber-400" }
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4 bg-white/5 backdrop-blur-lg p-4 rounded-2xl border border-white/5 hover:border-white/10 transition-colors">
                <div className={`p-2 rounded-xl bg-white/5 ${feature.color}`}>
                  <feature.icon className="w-5 h-5" />
                </div>
                <span className="text-slate-200 font-bold">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side: Auth Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-20 relative">
        <div className="w-full max-w-md">
          <div className="mb-10 text-center lg:text-left">
            <h2 className="text-4xl font-black text-slate-900 mb-3 tracking-tight">
              {isLogin ? 'Welcome back!' : 'Create an account'}
            </h2>
            <p className="text-slate-500 font-medium text-lg">
              {isLogin 
                ? "Enter your credentials to access your dashboard." 
                : "Join thousands of creators making beautiful event sites."}
            </p>
          </div>

          <div className="bg-white p-2 rounded-[32px] shadow-2xl shadow-slate-200 border border-slate-100">
            <div className="p-8">
              <form className="space-y-6" onSubmit={handleSubmit}>
                {successMsg && (
                  <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 p-5 rounded-2xl text-sm flex items-start gap-4 animate-in fade-in zoom-in-95">
                    <CheckCircle2 className="w-6 h-6 flex-shrink-0 text-emerald-500" />
                    <div>
                      <p className="font-black mb-1 text-emerald-800">Check your inbox!</p>
                      <p className="font-medium opacity-90">{successMsg}</p>
                    </div>
                  </div>
                )}
                
                {error && (
                  <div className="bg-rose-50 border border-rose-100 text-rose-600 p-4 rounded-2xl text-sm flex items-center gap-3 animate-in shake-1 duration-500">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p className="font-bold">{error}</p>
                  </div>
                )}
                
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Email Address</label>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Mail className="h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                    </div>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="block w-full pl-14 pr-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-bold placeholder-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                      placeholder="alex@example.com"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between pl-1">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Password</label>
                    {isLogin && (
                      <button type="button" className="text-[10px] font-black text-indigo-600 uppercase tracking-widest hover:text-indigo-700">Forgot?</button>
                    )}
                  </div>
                  <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
                      <Lock className="h-5 w-5 text-slate-300 group-focus-within:text-indigo-500 transition-colors" />
                    </div>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="block w-full pl-14 pr-14 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-bold placeholder-slate-300 focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 transition-all"
                      placeholder="••••••••"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-5 flex items-center text-slate-300 hover:text-indigo-500 transition-colors cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-3 py-5 px-6 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-indigo-600 transition-all shadow-xl shadow-slate-200 disabled:opacity-70 group cursor-pointer"
                >
                  {loading ? (
                    <Loader2 className="w-6 h-6 animate-spin" />
                  ) : (
                    <>
                      {isLogin ? 'Sign In to Dashboard' : 'Get Started Now'}
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>
              </form>
            </div>
            
            <div className="p-8 bg-slate-50 border-t border-slate-100 rounded-b-[32px] text-center">
              <p className="text-slate-500 font-bold text-sm">
                {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                <button 
                  onClick={() => navigate(isLogin ? '/signup' : '/login')}
                  className="text-indigo-600 hover:text-indigo-700 underline underline-offset-4 decoration-2 cursor-pointer"
                >
                  {isLogin ? 'Create one for free' : 'Sign in here'}
                </button>
              </p>
            </div>
          </div>
          
          <p className="mt-12 text-center text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-60">
            &copy; 2026 Aamantran SaaS. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
