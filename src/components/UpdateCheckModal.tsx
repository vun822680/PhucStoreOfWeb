import { CheckCircle2, RefreshCw, Sparkles, X } from 'lucide-react';
import storeData from '../data/store.json';
import type { AppItem } from '../types/app';
import { AppIcon } from './AppIcon';

interface UpdateCheckModalProps {
  isOpen: boolean;
  isChecking: boolean;
  hasUpdate: boolean;
  lastChecked: string | null;
  apps: AppItem[];
  onRecheck: () => void;
  onApplyUpdate: () => void;
  onClose: () => void;
}

export function UpdateCheckModal({
  isOpen,
  isChecking,
  hasUpdate,
  lastChecked,
  apps,
  onRecheck,
  onApplyUpdate,
  onClose,
}: UpdateCheckModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="update-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md rounded-2xl bg-white dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] shadow-2xl overflow-hidden animate-scale-in"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="px-6 py-4 flex items-center justify-between border-b border-[#e8eaed] dark:border-[#2a2d32]">
          <h2
            id="update-modal-title"
            className="text-base font-semibold text-[#202124] dark:text-[#f1f3f4]"
          >
            Kiểm tra cập nhật hệ thống
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32]"
            aria-label="Đóng"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-5">
          {isChecking ? (
            <div className="py-8 flex flex-col items-center text-center gap-3">
              <RefreshCw className="w-8 h-8 text-[#01875f] dark:text-[#34d399] animate-spin" />
              <div className="text-sm font-medium text-[#202124] dark:text-[#f1f3f4]">
                Đang kiểm tra bản mới nhất...
              </div>
              <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                Đang đối chiếu Service Worker và phiên bản hệ sinh thái.
              </p>
            </div>
          ) : (
            <>
              {hasUpdate ? (
                <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-300/60 dark:border-amber-700/50 flex items-start gap-3 mb-4">
                  <Sparkles className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-semibold text-amber-900 dark:text-amber-200">
                      Có bản cập nhật mới cho PhucStoreOfWeb!
                    </div>
                    <p className="text-xs text-amber-800/90 dark:text-amber-200/85 mt-0.5 leading-relaxed">
                      Nhấn &ldquo;Cập nhật ngay&rdquo; để áp dụng phiên bản mới nhất.
                    </p>
                  </div>
                </div>
              ) : (
                <div className="p-3.5 rounded-xl bg-[#e6f4ea]/70 dark:bg-[#0d3126]/65 border border-[#01875f]/25 dark:border-[#00a876]/35 flex items-start gap-3 mb-4">
                  <CheckCircle2 className="w-5 h-5 text-[#01875f] dark:text-[#34d399] shrink-0 mt-0.5" />
                  <div>
                    <div className="text-sm font-semibold text-[#01583e] dark:text-[#6ee7b7]">
                      Bạn đang ở phiên bản mới nhất
                    </div>
                    <div className="text-xs text-[#016a4a]/90 dark:text-[#a7f3d0] mt-0.5 tabular-nums">
                      Lần kiểm tra gần nhất: {lastChecked ?? 'Vừa xong'} · PhucStoreOfWeb v
                      {storeData.version}
                    </div>
                  </div>
                </div>
              )}

              <div className="divide-y divide-[#f1f3f4] dark:divide-[#2a2d32]">
                {apps.map((app) => (
                  <div key={app.id} className="py-2.5 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <AppIcon
                        iconKey={app.iconKey}
                        iconUrl={app.iconUrl}
                        alt={`Icon ${app.name}`}
                        size="sm"
                        className="w-9 h-9 rounded-lg"
                      />
                      <div className="min-w-0">
                        <div className="text-sm font-medium text-[#202124] dark:text-[#f1f3f4] truncate">
                          {app.name}
                        </div>
                        <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                          Cập nhật {app.updatedAt}
                        </div>
                      </div>
                    </div>
                    <span className="text-xs font-mono text-[#01875f] dark:text-[#34d399] tabular-nums shrink-0">
                      v{app.version}
                    </span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div className="px-6 py-4 bg-[#f8f9fa] dark:bg-[#141619] border-t border-[#e8eaed] dark:border-[#2a2d32] flex items-center justify-end gap-2.5">
          {hasUpdate ? (
            <>
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-4 rounded-lg border border-[#dadce0] dark:border-[#3c4043] text-xs font-medium text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] transition-colors"
              >
                Để sau
              </button>
              <button
                type="button"
                onClick={onApplyUpdate}
                className="h-9 px-4 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-xs font-medium inline-flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Cập nhật ngay</span>
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                onClick={onRecheck}
                disabled={isChecking}
                className="h-9 px-4 rounded-lg border border-[#dadce0] dark:border-[#3c4043] text-xs font-medium text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isChecking ? 'animate-spin' : ''}`} />
                <span>Kiểm tra lại</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="h-9 px-4 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-xs font-medium transition-colors"
              >
                Đóng
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
