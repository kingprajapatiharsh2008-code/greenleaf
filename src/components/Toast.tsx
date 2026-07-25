import React, { useEffect } from 'react';
import { CheckCircle, X } from 'lucide-react';

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export const Toast: React.FC<ToastProps> = ({ message, onClose }) => {
  useEffect(() => {
    if (!message) return;
    const timer = setTimeout(() => {
      onClose();
    }, 4000);
    return () => clearTimeout(timer);
  }, [message, onClose]);

  if (!message) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 animate-fadeIn">
      <div className="flex items-center gap-3 bg-[#1b431e] text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-emerald-700 max-w-sm">
        <CheckCircle className="w-5 h-5 text-amber-300 shrink-0" />
        <p className="text-xs font-semibold flex-1">{message}</p>
        <button
          onClick={onClose}
          className="text-stone-300 hover:text-white p-1 rounded-lg"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
