import { useEffect } from 'react';
import { CheckCircle2, Download, Monitor, Share, Smartphone, X } from 'lucide-react';

interface PWAInstallModalProps {
  isOpen: boolean;
  isInstallable: boolean;
  isInstalled: boolean;
  isIOS: boolean;
  onTriggerInstall: () => Promise<boolean>;
  onClose: () => void;
}

export function PWAInstallModal({
  isOpen,
  isInstallable,
  isInstalled,
  isIOS,
  onTriggerInstall,
  onClose,
}: PWAInstallModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] shadow-2xl overflow-hidden animate-scale-in max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-[#dadce0] dark:bg-[#3c4043]" />
        </div>

        <div className="px-6 py-4 flex items-center justify-between border-b border-[#e8eaed] dark:border-[#2a2d32]">
          <h2
            id="pwa-modal-title"
            className="text-base font-semibold text-[#202124] dark:text-[#f1f3f4]"
          >
            Đưa PhucStoreOfWeb ra màn hình chính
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

        <div className="px-6 py-5 overflow-y-auto space-y-5">
          {/* App Logo Preview on Home Screen */}
          <div className="p-4 rounded-2xl bg-[#f8f9fa] dark:bg-[#202327] border border-[#e8eaed] dark:border-[#2a2d32] flex items-center gap-4">
            <img
              src="/pwa-192x192.png"
              alt="Logo PhucStoreOfWeb"
              className="w-16 h-16 rounded-2xl shadow-md shrink-0"
            />
            <div className="min-w-0">
              <div className="text-base font-semibold text-[#202124] dark:text-[#f1f3f4]">
                PhucStore
              </div>
              <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5 leading-relaxed">
                Biểu tượng chính thức sẽ xuất hiện trên màn hình chính máy tính & điện thoại.
              </div>
            </div>
          </div>

          {isInstalled ? (
            <div className="p-4 rounded-xl bg-[#e6f4ea] dark:bg-[#0d3126] border border-[#01875f]/25 flex items-center gap-3 text-sm text-[#01583e] dark:text-[#6ee7b7]">
              <CheckCircle2 className="w-5 h-5 shrink-0" />
              <span>PhucStoreOfWeb đã được cài đặt trên thiết bị của bạn!</span>
            </div>
          ) : isInstallable ? (
            <button
              type="button"
              onClick={async () => {
                const ok = await onTriggerInstall();
                if (ok) onClose();
              }}
              className="w-full h-11 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors shadow-sm"
            >
              <Download className="w-4 h-4" />
              <span>Cài đặt ngay lên màn hình chính</span>
            </button>
          ) : null}

          <div className="space-y-3 text-sm">
            {!isIOS && (
              <div className="p-3.5 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32]">
                <div className="flex items-center gap-2 font-semibold text-[#202124] dark:text-[#f1f3f4] mb-1.5">
                  <Monitor className="w-4 h-4 text-[#0284c7]" />
                  <span>Máy tính (Chrome / Edge)</span>
                </div>
                <ol className="text-xs sm:text-[13px] leading-relaxed space-y-1 list-decimal pl-4 text-[#5f6368] dark:text-[#9aa0a6]">
                  <li>Nhấn biểu tượng <strong>Cài đặt ứng dụng</strong> ở góc phải thanh địa chỉ.</li>
                  <li>Hoặc mở menu ba chấm → <strong>Truyền, lưu và chia sẻ</strong> → <strong>Cài đặt trang dưới dạng ứng dụng</strong>.</li>
                  <li>Logo <strong>PhucStore</strong> sẽ tự động xuất hiện trên Desktop / Start Menu.</li>
                </ol>
              </div>
            )}

            <div className="p-3.5 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32]">
              <div className="flex items-center gap-2 font-semibold text-[#202124] dark:text-[#f1f3f4] mb-1.5">
                <Smartphone className="w-4 h-4 text-[#01875f]" />
                <span>{isIOS ? 'iPhone / iPad (Safari)' : 'Điện thoại Android (Chrome)'}</span>
              </div>
              {isIOS ? (
                <ol className="text-xs sm:text-[13px] leading-relaxed space-y-1 list-decimal pl-4 text-[#5f6368] dark:text-[#9aa0a6]">
                  <li>Chạm nút <strong className="inline-flex items-center gap-0.5"><Share className="w-3 h-3" /> Chia sẻ</strong> ở thanh dưới Safari.</li>
                  <li>Cuộn xuống chọn <strong>Thêm vào MH chính (Add to Home Screen)</strong>.</li>
                  <li>Chạm <strong>Thêm</strong> để hiển thị logo <strong>PhucStore</strong> trên điện thoại.</li>
                </ol>
              ) : (
                <ol className="text-xs sm:text-[13px] leading-relaxed space-y-1 list-decimal pl-4 text-[#5f6368] dark:text-[#9aa0a6]">
                  <li>Mở menu ba chấm góc trên bên phải Chrome.</li>
                  <li>Chọn <strong>Cài đặt ứng dụng</strong> hoặc <strong>Thêm vào màn hình chính</strong>.</li>
                  <li>Xác nhận để logo <strong>PhucStore</strong> xuất hiện cùng các app khác.</li>
                </ol>
              )}
            </div>

            {!isIOS && (
              <div className="p-3.5 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32]">
                <div className="flex items-center gap-2 font-semibold text-[#202124] dark:text-[#f1f3f4] mb-1.5">
                  <Share className="w-4 h-4 text-[#4f46e5]" />
                  <span>iPhone / iPad (Safari)</span>
                </div>
                <p className="text-xs sm:text-[13px] leading-relaxed text-[#5f6368] dark:text-[#9aa0a6]">
                  Mở bằng Safari → bấm nút <strong>Chia sẻ</strong> → chọn{' '}
                  <strong>Thêm vào MH chính</strong> → nhấn <strong>Thêm</strong>.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
