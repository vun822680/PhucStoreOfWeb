import { RefreshCw, Sparkles, X } from 'lucide-react';

interface UpdateBannerProps {
  visible: boolean;
  onUpdate: () => void;
  onDismiss: () => void;
}

export function UpdateBanner({ visible, onUpdate, onDismiss }: UpdateBannerProps) {
  if (!visible) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-4 right-4 left-4 sm:left-auto z-50 sm:w-[360px] rounded-2xl bg-white dark:bg-[#1e2023] border border-[#01875f]/35 dark:border-[#00a876]/45 shadow-2xl p-4 animate-scale-in"
    >
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-[#e6f4ea] dark:bg-[#0d3126] text-[#01875f] dark:text-[#34d399] flex items-center justify-center shrink-0">
          <Sparkles className="w-4 h-4" aria-hidden="true" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4]">
            Có bản cập nhật mới!
          </div>
          <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5 leading-relaxed">
            Phiên bản mới của PhucStoreOfWeb đã sẵn sàng. Tải lại để nhận thay đổi mới nhất.
          </p>
          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={onUpdate}
              className="h-8 px-3.5 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Cập nhật ngay</span>
            </button>
            <button
              type="button"
              onClick={onDismiss}
              className="h-8 px-3 rounded-lg text-xs font-medium text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] transition-colors whitespace-nowrap"
            >
              Để sau
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="w-7 h-7 rounded-full flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] shrink-0"
          aria-label="Đóng thông báo cập nhật"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
