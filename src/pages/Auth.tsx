import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation, Link } from 'react-router-dom';
import { useAuthStore } from '../store/useAuthStore';
import api from '../services/api';
import { Loader2, ArrowRight, Eye, EyeOff, ChevronLeft } from 'lucide-react';
import { Mandala } from '../components/ui/Ornaments';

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
    setError('');
    setSuccessMsg('');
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
    <div className="site min-h-[100dvh] flex flex-col lg:grid lg:grid-cols-2 bg-royal-night lg:bg-ivory">
      {/* Royal panel: a header on phones, the left half on desktop */}
      <aside className="relative isolate overflow-hidden bg-royal-night text-ivory px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-16 lg:pb-0 lg:flex lg:flex-col lg:justify-center lg:px-16">
        <div className="absolute inset-0 jaali-overlay -z-10" />
        <Mandala className="absolute -right-24 -top-24 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2 w-72 h-72 lg:w-[640px] lg:h-[640px] text-gold-light/15 animate-slow-spin -z-10" petals={24} />

        <div className="flex items-center justify-between lg:absolute lg:top-8 lg:inset-x-16">
          <Link to="/" className="flex items-center gap-2.5" aria-label="Aamantran home">
            <Mandala petals={12} className="w-8 h-8 text-gold-light" />
            <span className="font-display text-[1.45rem] font-semibold">Aamantran</span>
          </Link>
          <Link to="/" className="w-11 h-11 -mr-2 flex items-center justify-center rounded-full text-ivory/70 hover:text-ivory hover:bg-white/5 lg:hidden" aria-label="Back to home">
            <ChevronLeft className="w-5 h-5" />
          </Link>
        </div>

        <div className="mt-10 lg:mt-0 animate-rise">
          <p className="font-deva text-gold-light text-xl lg:text-3xl">{isLogin ? 'पुनः स्वागत है' : 'शुभ आरम्भ'}</p>
          <h1 className="display-lg mt-3 lg:mt-5">
            {isLogin ? <>Welcome <span className="italic text-gold-gradient">back.</span></> : <>Begin your <span className="italic text-gold-gradient">invitation.</span></>}
          </h1>
          <p className="hidden lg:block mt-6 text-ivory/65 font-light leading-relaxed max-w-sm">
            For generations, an invitation has been the first blessing of a celebration. Send yours with the grace of a hand-delivered card.
          </p>
        </div>

        <p className="hidden lg:block absolute bottom-10 left-16 font-deva text-gold-light/50">अतिथि देवो भव · The guest is god</p>
      </aside>

      {/* Form: a sheet rising over the header on phones */}
      <main className="relative flex-1 -mt-8 lg:mt-0 rounded-t-[28px] lg:rounded-none bg-ivory px-5 sm:px-10 pt-9 pb-[max(2rem,env(safe-area-inset-bottom))] lg:flex lg:items-center lg:justify-center">
        <div className="w-full max-w-md mx-auto animate-rise" style={{ animationDelay: '120ms' }}>
          {/* Login / signup switch */}
          <div className="grid grid-cols-2 p-1 rounded-full bg-parchment border border-sandal" role="tablist">
            {[
              { path: '/login', label: 'Sign in', active: isLogin },
              { path: '/signup', label: 'Create account', active: !isLogin },
            ].map((tab) => (
              <Link
                key={tab.path}
                to={tab.path}
                role="tab"
                aria-selected={tab.active}
                className={`py-3 rounded-full text-center text-[0.72rem] tracking-[0.16em] uppercase transition-all ${
                  tab.active ? 'bg-maroon text-ivory shadow-md' : 'text-ink-soft hover:text-maroon'
                }`}
              >
                {tab.label}
              </Link>
            ))}
          </div>

          <p className="mt-7 text-ink-soft font-light leading-relaxed">
            {isLogin
              ? 'Sign in to continue crafting your invitations.'
              : 'Design, preview and share your first invitation in minutes.'}
          </p>

          <form className="mt-7 space-y-5" onSubmit={handleSubmit}>
            {successMsg && (
              <div role="status" className="rounded-2xl border border-gold/40 bg-parchment px-5 py-4">
                <p className="font-display text-xl text-maroon">Please check your inbox</p>
                <p className="mt-1 text-sm text-ink-soft">{successMsg}</p>
              </div>
            )}

            {error && (
              <div role="alert" className="rounded-2xl border border-kumkum/30 bg-[#FBEDEA] px-5 py-4 text-sm text-kumkum">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="email" className="field-label">Email address</label>
              <input
                id="email"
                type="email"
                inputMode="email"
                required
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="field"
                placeholder="you@example.com"
              />
            </div>

            <div>
              <label htmlFor="password" className="field-label">Password</label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  autoComplete={isLogin ? 'current-password' : 'new-password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="field pr-14"
                  placeholder={isLogin ? 'Your password' : 'At least 6 characters'}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  className="absolute inset-y-0 right-1 w-12 flex items-center justify-center text-ink-soft/60 hover:text-maroon transition-colors cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <button type="submit" disabled={loading} className="btn-royal w-full !mt-8">
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  {isLogin ? 'Sign in' : 'Create account'}
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>

          <p className="mt-8 text-center text-sm text-ink-soft">
            {isLogin ? 'New to Aamantran?' : 'Already have an account?'}{' '}
            <Link to={isLogin ? '/signup' : '/login'} className="link-royal">
              {isLogin ? 'Create an account' : 'Sign in'}
            </Link>
          </p>
        </div>
      </main>
    </div>
  );
}
