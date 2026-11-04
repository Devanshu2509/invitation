import React from 'react';
import { X, Loader2 } from 'lucide-react';
import { OrnamentDivider } from './Ornaments';
import { Portal } from './Portal';

interface ConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  type?: 'danger' | 'warning' | 'info';
  isLoading?: boolean;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  type = 'danger',
  isLoading = false,
}) => {
  if (!isOpen) return null;

  // Destructive actions use a deeper red; everything else uses the regular maroon button
  const confirmClass = type === 'danger' ? '!bg-kumkum hover:!bg-maroon' : '';

  return (
    <Portal>
    <div className="fixed inset-0 z-[300] overflow-y-auto" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
      <div className="fixed inset-0 bg-maroon-deep/70 backdrop-blur-sm" onClick={onClose} />

      <div className="flex min-h-full items-center justify-center p-4">
        <div className="site relative w-full max-w-md panel frame-gold p-8 sm:p-10 text-center shadow-2xl" onClick={(e) => e.stopPropagation()}>
          <button
            onClick={onClose}
            aria-label="Close"
            className="absolute top-4 right-4 p-2 text-ink-soft hover:text-maroon transition-colors cursor-pointer z-10"
          >
            <X className="w-5 h-5" />
          </button>

          <h3 id="confirm-title" className="font-display text-3xl text-maroon-deep">{title}</h3>
          <OrnamentDivider className="my-5" />
          <p className="text-ink-soft font-light leading-relaxed">{message}</p>

          <div className="mt-8 flex flex-col-reverse sm:flex-row gap-3">
            <button type="button" disabled={isLoading} onClick={onClose} className="btn-outline flex-1">
              {cancelText}
            </button>
            <button type="button" disabled={isLoading} onClick={onConfirm} className={`btn-royal flex-1 ${confirmClass}`}>
              {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
              {confirmText}
            </button>
          </div>
        </div>
      </div>
    </div>
    </Portal>
  );
};
