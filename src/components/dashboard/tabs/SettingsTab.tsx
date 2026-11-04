import { useState, useEffect } from 'react';
import { LogOut, Loader2 } from 'lucide-react';
import { useAuthStore } from '../../../store/useAuthStore';
import { ConfirmationModal } from '../../ui/ConfirmationModal';
import { Portal } from '../../ui/Portal';
import api from '../../../services/api';

const Toast = ({ message, type, onClose }: { message: string, type: 'success' | 'error', onClose: () => void }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <Portal>
      <div role="status" className={`fixed bottom-28 inset-x-4 md:bottom-8 md:left-auto md:right-8 z-[110] rounded-2xl px-6 py-4 shadow-2xl text-sm font-body border ${
        type === 'success' ? 'bg-maroon-deep text-ivory border-gold-light/40' : 'bg-[#FBEDEA] text-kumkum border-kumkum/30'
      }`}>
        {message}
      </div>
    </Portal>
  );
};

export default function SettingsTab() {
  const { user, logout, login, token, refreshToken } = useAuthStore();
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
      setToast({ message: 'Please enter your full name', type: 'error' });
      return;
    }

    setIsSaving(true);
    try {
      const response = await api.put('/api/auth/me', { full_name: fullName });

      // Update local storage and store, keeping the refresh token
      if (user && token) {
        const updatedUser = { ...user, full_name: response.data.full_name };
        login(updatedUser, token, refreshToken || undefined);
      }

      setToast({ message: 'Your profile has been updated', type: 'success' });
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
    <div className="animate-rise max-w-3xl">
      <div>
        <p className="eyebrow">Your account</p>
        <h2 className="display-md text-maroon-deep mt-2">Settings</h2>
      </div>

      <section className="panel mt-10 p-6 sm:p-10">
        <h3 className="font-display text-2xl text-maroon-deep">Profile</h3>
        <p className="text-sm text-ink-soft font-light mt-1">Your name appears in your studio.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          <div>
            <label htmlFor="settings-name" className="field-label">Full name</label>
            <input
              id="settings-name"
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Your full name"
              className="field"
            />
          </div>
          <div>
            <span className="field-label">Email address</span>
            <p className="field !bg-parchment/60 text-ink-soft truncate">{user?.email}</p>
          </div>
        </div>

        <div className="mt-8 flex justify-end">
          <button onClick={handleSaveProfile} disabled={isSaving} className="btn-royal">
            {isSaving && <Loader2 className="w-4 h-4 animate-spin" />}
            Save changes
          </button>
        </div>
      </section>

      <section className="panel mt-6 p-6 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <h3 className="font-display text-2xl text-maroon-deep">Sign out</h3>
          <p className="text-sm text-ink-soft font-light mt-1">Your invitations stay live for your guests after you sign out.</p>
        </div>
        <button onClick={() => setShowLogoutConfirm(true)} className="btn-outline shrink-0">
          <LogOut className="w-4 h-4" />
          Sign out
        </button>
      </section>

      <ConfirmationModal
        isOpen={showLogoutConfirm}
        onClose={() => setShowLogoutConfirm(false)}
        onConfirm={logout}
        title="Sign out?"
        message="You will be signed out of your studio. Your invitations remain live and open for your guests."
        confirmText="Sign out"
        cancelText="Stay"
        type="info"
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
