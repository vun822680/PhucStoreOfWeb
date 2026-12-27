import { Bookmark, ChevronRight, Download } from 'lucide-react';
import type { AppItem } from '../types/app';
import { AppIcon } from './AppIcon';

interface AppCardProps {
  app: AppItem;
  isSaved: boolean;
  onToggleSave: (app: AppItem) => void;
  onSelect: (app: AppItem) => void;
  onQuickOpen: (app: AppItem) => void;
  onDownload: (app: AppItem) => void;
}

export function AppCard({
  app,
  isSaved,
  onToggleSave,
  onSelect,
  onQuickOpen,
  onDownload,
}: AppCardProps) {
  return (
    <article
      className="group relative flex flex-col justify-between p-4 sm:p-5 rounded-2xl bg-white dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] hover:bg-[#f8f9fa] dark:hover:bg-[#212428] hover:border-[#dadce0] dark:hover:border-[#3c4043] transition-all duration-150 cursor-pointer"
      onClick={() => onSelect(app)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(app);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Xem chi tiết ${app.name}`}
    >
      <div>
        <div className="flex items-start justify-between gap-3 mb-3.5">
          <div className="flex items-center gap-3.5 min-w-0">
            <AppIcon
              iconKey={app.iconKey}
              iconUrl={app.iconUrl}
              alt={`Icon ${app.name}`}
              size="md"
            />
            <div className="min-w-0">
              <h3 className="text-base font-semibold text-[#202124] dark:text-[#f1f3f4] truncate group-hover:text-[#01875f] dark:group-hover:text-[#34d399] transition-colors">
                {app.name}
              </h3>
              <p className="mt-0.5 text-xs text-[#5f6368] dark:text-[#9aa0a6] truncate tabular-nums">
                {app.category}
                <span className="mx-1.5" aria-hidden="true">·</span>
                v{app.version}
                <span className="mx-1.5" aria-hidden="true">·</span>
                {app.updatedAt}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onToggleSave(app);
              }}
              aria-pressed={isSaved}
              aria-label={isSaved ? `Bỏ lưu ${app.name}` : `Lưu ${app.name}`}
              title={isSaved ? 'Đã lưu' : 'Lưu ứng dụng'}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f] ${
                isSaved
                  ? 'text-[#01875f] dark:text-[#34d399] bg-[#e6f4ea] dark:bg-[#0d3126]'
                  : 'text-[#9aa0a6] dark:text-[#6b7280] hover:text-[#202124] dark:hover:text-[#f1f3f4] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
            </button>
            <ChevronRight
              className="w-4 h-4 text-[#9aa0a6] dark:text-[#6b7280] shrink-0 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </div>
        </div>

        <p className="text-[13.5px] leading-relaxed text-[#3c4043] dark:text-[#c7ccd2] line-clamp-2 mb-4">
          {app.shortDescription}
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-3.5 border-t border-[#f1f3f4] dark:border-[#2a2d32]">
        <span className="text-xs text-[#5f6368] dark:text-[#9aa0a6] truncate tabular-nums">
          Web {app.sizeBreakdown.web}
          <span className="mx-1.5" aria-hidden="true">·</span>
          PC {app.sizeBreakdown.pc}
          <span className="mx-1.5" aria-hidden="true">·</span>
          APK {app.sizeBreakdown.apk}
        </span>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onDownload(app);
            }}
            className="h-9 px-3 rounded-lg border border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#202327] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] text-[#3c4043] dark:text-[#e8eaed] text-xs font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label={`Tải về ${app.name}`}
          >
            <Download className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Tải về</span>
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onQuickOpen(app);
            }}
            className="h-9 px-4 rounded-lg bg-[#e6f4ea] hover:bg-[#01875f] text-[#016a4a] hover:text-white dark:bg-[#0d3126] dark:hover:bg-[#00a876] dark:text-[#6ee7b7] dark:hover:text-white text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label={`Mở nhanh ${app.name}`}
          >
            Mở
          </button>
        </div>
      </div>
    </article>
  );
}
