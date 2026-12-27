import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Globe,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { AppItem } from '../types/app';
import { AppIcon } from './AppIcon';
import { StoreLogo } from './StoreLogo';

interface DownloadModalProps {
  app: AppItem | null;
  onClose: () => void;
}

export function DownloadModal({ app, onClose }: DownloadModalProps) {
  const [activeTab, setActiveTab] = useState<'packages' | 'pwa'>('packages');
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    if (!app) return;
    setActiveTab('packages');
    setCopiedUrl(false);
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [app, onClose]);

  if (!app) return null;

  const handleCopyUrl = async () => {
    try {
      await navigator.clipboard.writeText(app.webUrl);
      setCopiedUrl(true);
      setTimeout(() => setCopiedUrl(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="download-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] shadow-2xl overflow-hidden animate-scale-in max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Mobile grab handle */}
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-[#dadce0] dark:bg-[#3c4043]" />
        </div>

        {/* Header */}
        <div className="px-6 py-4 flex items-center justify-between gap-4 border-b border-[#e8eaed] dark:border-[#2a2d32]">
          <div className="flex items-center gap-3 min-w-0">
            {app.id === 'phuc-store-of-web' ? (
              <StoreLogo size="md" showWordmark={false} />
            ) : (
              <AppIcon
                iconKey={app.iconKey}
                iconUrl={app.iconUrl}
                alt={`Icon ${app.name}`}
                size="sm"
              />
            )}
            <div className="min-w-0">
              <h2
                id="download-modal-title"
                className="text-base font-semibold text-[#202124] dark:text-[#f1f3f4] truncate"
              >
                Tải về {app.name}
              </h2>
              <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                Phiên bản {app.version} · {app.sizeSummary}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] shrink-0"
            aria-label="Đóng hộp thoại tải về"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tabs */}
        <div className="px-6 pt-4">
          <div className="grid grid-cols-2 p-1 rounded-xl bg-[#f1f3f4] dark:bg-[#24272c] gap-1">
            <button
              type="button"
              onClick={() => setActiveTab('packages')}
              className={`h-9 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                activeTab === 'packages'
                  ? 'bg-white dark:bg-[#1a1c1f] text-[#202124] dark:text-[#f1f3f4] shadow-sm'
                  : 'text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4]'
              }`}
            >
              Windows & Android
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('pwa')}
              className={`h-9 rounded-lg text-[13px] font-medium transition-colors whitespace-nowrap ${
                activeTab === 'pwa'
                  ? 'bg-white dark:bg-[#1a1c1f] text-[#202124] dark:text-[#f1f3f4] shadow-sm'
                  : 'text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4]'
              }`}
            >
              Cài đặt PWA
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="px-6 py-5 overflow-y-auto space-y-4">
          {activeTab === 'packages' ? (
            <>
              {/* Windows (.exe) */}
              <div className="p-4 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32] bg-[#f8f9fa] dark:bg-[#202327]">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#2a2d32] border border-[#e8eaed] dark:border-[#3c4043] flex items-center justify-center shrink-0">
                      <Monitor className="w-5 h-5 text-[#0284c7] dark:text-[#38bdf8]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4]">
                        Windows (.exe)
                      </div>
                      <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                        Dung lượng dự kiến {app.sizeBreakdown.pc}
                        {!app.exeUrl && !app.exePortableUrl && ' · Sắp có bản PC'}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {app.exeUrl ? (
                    <a
                      href={app.exeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-10 px-3 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Tải .exe thuần</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full h-10 px-3 rounded-lg bg-[#e8eaed] dark:bg-[#2c3036] text-[#5f6368] dark:text-[#9aa0a6] text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-not-allowed whitespace-nowrap"
                    >
                      <span>.exe thuần (Sắp có)</span>
                    </button>
                  )}

                  {app.exePortableUrl ? (
                    <a
                      href={app.exePortableUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-10 px-3 rounded-lg border border-[#01875f] dark:border-[#00a876] bg-white dark:bg-[#1a1c1f] hover:bg-[#e6f4ea] dark:hover:bg-[#0d3126]/60 text-[#01875f] dark:text-[#34d399] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-4 h-4 shrink-0" />
                      <span>Tải .exe Portable</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="w-full h-10 px-3 rounded-lg border border-[#dadce0] dark:border-[#3c4043] bg-transparent text-[#5f6368] dark:text-[#9aa0a6] text-sm font-medium inline-flex items-center justify-center gap-1.5 cursor-not-allowed whitespace-nowrap"
                    >
                      <span>.exe Portable (Sắp có)</span>
                    </button>
                  )}
                </div>
              </div>

              {/* Android (.apk) */}
              <div className="p-4 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32] bg-[#f8f9fa] dark:bg-[#202327]">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-white dark:bg-[#2a2d32] border border-[#e8eaed] dark:border-[#3c4043] flex items-center justify-center shrink-0">
                      <Smartphone className="w-5 h-5 text-[#01875f] dark:text-[#34d399]" />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4]">
                        Android (.apk)
                      </div>
                      <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                        Dung lượng dự kiến {app.sizeBreakdown.apk}
                        {!app.apkUrl && ' · Sắp có bản Android'}
                      </div>
                    </div>
                  </div>
                </div>

                {app.apkUrl ? (
                  <a
                    href={app.apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-10 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <Download className="w-4 h-4" />
                    <span>Tải bản Android (.apk)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full h-10 rounded-lg bg-[#e8eaed] dark:bg-[#2c3036] text-[#5f6368] dark:text-[#9aa0a6] text-sm font-medium inline-flex items-center justify-center gap-2 cursor-not-allowed"
                  >
                    <span>Đang cập nhật bản cài đặt</span>
                  </button>
                )}
              </div>

              <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6] leading-relaxed">
                Trong khi chờ gói cài đặt PC và Android, bạn có thể chuyển sang tab{' '}
                <button
                  type="button"
                  onClick={() => setActiveTab('pwa')}
                  className="font-medium text-[#01875f] dark:text-[#34d399] hover:underline"
                >
                  Cài đặt PWA
                </button>{' '}
                để thêm trực tiếp {app.name} lên màn hình chính.
              </p>
            </>
          ) : (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-[#e6f4ea]/65 dark:bg-[#0d3126]/60 border border-[#01875f]/25 dark:border-[#00a876]/35 flex items-start gap-3">
                <Globe className="w-4 h-4 text-[#01875f] dark:text-[#34d399] mt-0.5 shrink-0" />
                <p className="text-xs sm:text-[13px] text-[#01583e] dark:text-[#a7f3d0] leading-relaxed">
                  Ứng dụng web hoạt động nhẹ ({app.sizeBreakdown.web}) và có thể ghim như một ứng
                  dụng độc lập trên cả máy tính lẫn điện thoại.
                </p>
              </div>

              <div className="space-y-3 text-sm text-[#3c4043] dark:text-[#d2d5da]">
                <div className="p-3.5 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32]">
                  <div className="font-semibold text-[#202124] dark:text-[#f1f3f4] mb-1.5">
                    1. Trên Chrome / Edge (Máy tính & Android)
                  </div>
                  <ol className="text-xs sm:text-[13px] leading-relaxed space-y-1 list-decimal pl-4 text-[#5f6368] dark:text-[#9aa0a6]">
                    <li>Mở địa chỉ ứng dụng trong tab trình duyệt mới.</li>
                    <li>Bấm biểu tượng cài đặt trên thanh địa chỉ hoặc menu ba chấm.</li>
                    <li>Chọn &ldquo;Cài đặt ứng dụng&rdquo; hoặc &ldquo;Thêm vào màn hình chính&rdquo;.</li>
                  </ol>
                </div>

                <div className="p-3.5 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32]">
                  <div className="font-semibold text-[#202124] dark:text-[#f1f3f4] mb-1.5">
                    2. Trên Safari (iPhone / iPad)
                  </div>
                  <ol className="text-xs sm:text-[13px] leading-relaxed space-y-1 list-decimal pl-4 text-[#5f6368] dark:text-[#9aa0a6]">
                    <li>Mở liên kết ứng dụng bằng Safari.</li>
                    <li>Chạm nút Chia sẻ (biểu tượng mũi tên đi lên).</li>
                    <li>Chọn &ldquo;Thêm vào MH chính&rdquo; rồi nhấn Thêm.</li>
                  </ol>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <a
                  href={app.webUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 h-10 px-4 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors"
                >
                  <span>Mở ứng dụng để cài đặt</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyUrl}
                  className="h-10 px-3.5 rounded-lg border border-[#dadce0] dark:border-[#3c4043] text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] text-sm font-medium inline-flex items-center gap-1.5 transition-colors shrink-0"
                  aria-label="Sao chép đường dẫn ứng dụng"
                >
                  {copiedUrl ? (
                    <>
                      <Check className="w-4 h-4 text-[#01875f] dark:text-[#34d399]" />
                      <span>Đã chép</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Sao chép</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
