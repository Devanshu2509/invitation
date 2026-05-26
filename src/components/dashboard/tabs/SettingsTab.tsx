import React, { useState, useEffect } from 'react';
import { User, Mail, Shield, Bell, LogOut, CreditCard, ChevronRight, Save, CheckCircle2, AlertCircle } from 'lucide-react';
import { useAuthStore } from '../../../store/useAuthStore';
import { ConfirmationModal } from '../../ui/ConfirmationModal';
import api from '../../../services/api';

const Toast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div className={`fixed bottom-10 right-10 z-[110] flex items-center gap-3 px-6 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-right-10 duration-500 ${
      type === 'success' ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'
    }`}>
      {type === 'success' ? <CheckCircle2 className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
      <span className="font-bold text-sm tracking-wide">{message}</span>
    </div>
  );
};

export default function SettingsTab() {
  const { user, logout, login, token } = useAuthStore();
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [fullName, setFullName] = useState(user?.full_name || '');
  const [toast, setToast] = useState<{ message: string, type: 'success' | 'error' } | null>(null);

  // Sync state with store
  useEffect(() => {
    if (user?.full_name) {
      setFullName(user.full_name);
    }
  }, [user]);

  const handleSaveProfile = async () => {
    if (!fullName.trim()) {
      setToast({ message: 'Full name is required', type: 'error' });
      return;
    }

    setIsSaving(true);
    try {
      const response = await api.put('/api/auth/me', { full_name: fullName });
      
      // Update local storage and store
      if (user && token) {
        const updatedUser = { ...user, full_name: response.data.full_name };
        login(updatedUser, token);
      }
      
      setToast({ message: 'Profile updated successfully!', type: 'success' });
    } catch (err: any) {
      console.error('Failed to update profile:', err);
      setToast({ 
        message: err.response?.data?.detail || 'Failed to update profile', 
        type: 'error' 
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-300 max-w-4xl">
      <div className="mb-12">
        <h2 className="text-3xl font-black text-slate-900">Account Settings</h2>
        <p className="text-slate-500 mt-1 font-medium text-lg">Manage your profile and platform preferences.</p>
      </div>

      <div className="space-y-8">
        {/* Profile Section */}
        <div className="bg-white rounded-[40px] border border-slate-50 p-10 shadow-sm">
          <div className="flex items-center gap-4 mb-10">
            <div className="w-16 h-16 bg-indigo-50 text-indigo-600 rounded-[24px] flex items-center justify-center">
              <User className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">Personal Information</h3>
              <p className="text-slate-400 font-medium text-sm tracking-wide uppercase">Your identity on the platform</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Email Address</label>
              <div className="flex items-center gap-3 px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl">
                <Mail className="w-5 h-5 text-slate-300" />
                <span className="text-slate-900 font-bold text-sm">{user?.email}</span>
              </div>
            </div>
            
            <div className="space-y-3">
              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest pl-1">Full Name</label>
              <input 
                type="text" 
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full px-5 py-4 bg-white border border-slate-200 rounded-2xl text-slate-900 font-bold text-sm focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 outline-none transition-all"
              />
            </div>
          </div>

          <div className="mt-10 flex justify-end">
            <button 
              onClick={handleSaveProfile}
              disabled={isSaving}
              className="flex items-center gap-3 px-8 py-4 bg-indigo-600 text-white rounded-2xl font-black hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100"
            >
              {isSaving ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
              ) : (
                <Save className="w-5 h-5" />
              )}
              Save Changes
            </button>
          </div>
        </div>

        {/* Plan Section */}
        <div className="bg-white rounded-[40px] border border-slate-50 p-10 shadow-sm flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-amber-50 text-amber-600 rounded-[24px] flex items-center justify-center">
              <CreditCard className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-3">
                <h3 className="text-2xl font-black text-slate-900">Current Plan</h3>
                <span className="px-3 py-1 bg-indigo-600 text-white text-[10px] font-black uppercase tracking-widest rounded-full">Pro Member</span>
              </div>
              <p className="text-slate-400 font-medium mt-1">Unlock all premium themes and infinite exports.</p>
            </div>
          </div>
          <button className="flex items-center gap-2 text-indigo-600 font-black hover:gap-4 transition-all">
            Manage Subscription
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Danger Zone */}
        <div className="bg-rose-50/50 rounded-[40px] border border-rose-100 p-10 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="w-16 h-16 bg-rose-100 text-rose-600 rounded-[24px] flex items-center justify-center">
              <Shield className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-2xl font-black text-slate-900">Security & Privacy</h3>
              <p className="text-slate-400 font-medium mt-1">Manage your access and session security.</p>
            </div>
          </div>
        <button 
            onClick={() => setShowLogoutConfirm(true)}
            className="flex items-center gap-3 px-8 py-4 bg-white border border-rose-100 text-rose-600 rounded-2xl font-black hover:bg-rose-600 hover:text-white transition-all shadow-sm"
          >
            <LogOut className="w-5 h-5" />
            Sign Out
          </button>
        </div>
      </div>

      <ConfirmationModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={logout}
        title="Ready to leave?"
        message="You will be securely signed out of your dashboard. Your invitations will remain live and accessible to your guests."
        confirmText="Sign Out"
        cancelText="Stay Here"
        variant="danger"
      />

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}
