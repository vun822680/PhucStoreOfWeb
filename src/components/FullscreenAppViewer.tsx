import { useState } from 'react';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  RotateCw,
} from 'lucide-react';
import type { AppItem } from '../types/app';
import { AppIcon } from './AppIcon';

interface FullscreenAppViewerProps {
  app: AppItem;
  onClose: () => void;
}

export function FullscreenAppViewer({ app, onClose }: FullscreenAppViewerProps) {
  const [reloadKey, setReloadKey] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleReload = () => {
    setIsLoaded(false);
    setReloadKey((k) => k + 1);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(app.webUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore if clipboard API unavailable
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-white dark:bg-[#131416]">
      {/* Slim control bar to return to Store */}
      <div className="h-12 px-3 sm:px-4 bg-white dark:bg-[#1a1c1f] border-b border-[#e8eaed] dark:border-[#2a2d32] flex items-center justify-between gap-3 shrink-0">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={onClose}
            className="h-8 px-2.5 rounded-lg inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#202124] dark:text-[#f1f3f4] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] transition-colors whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Về Store</span>
          </button>

          <span className="h-4 w-px bg-[#dadce0] dark:bg-[#3c4043] shrink-0" aria-hidden="true" />

          <div className="flex items-center gap-2 min-w-0">
            <AppIcon
              iconKey={app.iconKey}
              iconUrl={app.iconUrl}
              alt={`Icon ${app.name}`}
              size="sm"
              className="w-6 h-6 rounded-md"
            />
            <span className="text-xs sm:text-[13px] font-semibold text-[#202124] dark:text-[#f1f3f4] truncate">
              {app.name}
            </span>
            <span className="hidden md:inline text-xs font-mono text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
              v{app.version}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={handleReload}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] transition-colors"
            title="Tải lại ứng dụng"
            aria-label="Tải lại ứng dụng"
          >
            <RotateCw className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] transition-colors"
            title="Sao chép liên kết"
            aria-label="Sao chép liên kết"
          >
            {copied ? (
              <Check className="w-4 h-4 text-[#01875f] dark:text-[#34d399]" />
            ) : (
              <Copy className="w-4 h-4" />
            )}
          </button>

          <a
            href={app.webUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="h-8 px-2.5 sm:px-3 rounded-lg inline-flex items-center gap-1.5 text-xs font-medium text-[#01875f] dark:text-[#34d399] hover:bg-[#e6f4ea] dark:hover:bg-[#0d3126] transition-colors whitespace-nowrap"
          >
            <span className="hidden sm:inline">Tab mới</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>

      {/* Loading indicator strip + subtle iframe-notice */}
      {!isLoaded && (
        <div className="px-4 py-2 bg-[#f8f9fa] dark:bg-[#16181b] border-b border-[#e8eaed] dark:border-[#2a2d32] flex flex-wrap items-center justify-between gap-2 text-xs text-[#5f6368] dark:text-[#9aa0a6]">
          <span>Đang tải {app.name} từ {new URL(app.webUrl).hostname}...</span>
          <a
            href={app.webUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-[#01875f] dark:text-[#34d399] hover:underline"
          >
            Nếu màn hình trống, bấm để mở trực tiếp trong tab mới
          </a>
        </div>
      )}

      {/* Embedded app frame */}
      <div className="flex-1 relative bg-[#f8f9fa] dark:bg-[#131416]">
        <iframe
          key={reloadKey}
          src={app.webUrl}
          title={app.name}
          onLoad={() => setIsLoaded(true)}
          className="w-full h-full border-0"
          allow="clipboard-read; clipboard-write; fullscreen"
        />
      </div>
    </div>
  );
}
