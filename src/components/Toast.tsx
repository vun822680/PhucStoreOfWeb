import { CheckCircle2, Info, X } from 'lucide-react';

export interface ToastMessage {
  id: number;
  text: string;
  tone?: 'success' | 'info';
}

interface ToastProps {
  toast: ToastMessage | null;
  onDismiss: () => void;
}

export function Toast({ toast, onDismiss }: ToastProps) {
  if (!toast) return null;
  const isSuccess = (toast.tone ?? 'success') === 'success';

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-[60] max-w-[calc(100vw-2rem)] rounded-xl bg-[#202124] dark:bg-[#2a2d32] text-white border border-white/10 shadow-2xl px-4 py-2.5 flex items-center gap-2.5 animate-scale-in"
    >
      {isSuccess ? (
        <CheckCircle2 className="w-4 h-4 text-[#34d399] shrink-0" aria-hidden="true" />
      ) : (
        <Info className="w-4 h-4 text-[#38bdf8] shrink-0" aria-hidden="true" />
      )}
      <span className="text-xs sm:text-[13px] font-medium truncate">{toast.text}</span>
      <button
        type="button"
        onClick={onDismiss}
        className="w-6 h-6 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 shrink-0 ml-1"
        aria-label="Đóng thông báo"
      >
        <X className="w-3.5 h-3.5" />
      </button>
    </div>
  );
}
