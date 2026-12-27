import { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Download, ExternalLink } from 'lucide-react';
import type { AppItem } from '../types/app';
import { AppIcon } from './AppIcon';

interface FeaturedSpotlightProps {
  apps: AppItem[];
  onSelectApp: (app: AppItem) => void;
  onDownloadApp: (app: AppItem) => void;
  onLaunchFullscreen: (app: AppItem) => void;
}

const AUTO_ROTATE_MS = 6500;

export function FeaturedSpotlight({
  apps,
  onSelectApp,
  onDownloadApp,
  onLaunchFullscreen,
}: FeaturedSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [imageErrorMap, setImageErrorMap] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (apps.length <= 1 || isPaused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % apps.length);
    }, AUTO_ROTATE_MS);
    return () => window.clearInterval(timer);
  }, [apps.length, isPaused]);

  if (apps.length === 0) return null;
  const activeApp = apps[activeIndex] ?? apps[0];
  const hasImageError = imageErrorMap[activeApp.id];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + apps.length) % apps.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % apps.length);
  };

  return (
    <section
      aria-labelledby="featured-heading"
      className="mb-10"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
    >
      <div className="flex items-end justify-between gap-4 mb-4">
        <h2
          id="featured-heading"
          className="text-xl sm:text-[22px] font-semibold tracking-tight text-[#202124] dark:text-[#f1f3f4]"
        >
          Ứng dụng nổi bật
        </h2>
        <div className="flex items-center gap-2 shrink-0">
          <span className="hidden sm:inline text-xs sm:text-[13px] text-[#5f6368] dark:text-[#9aa0a6] tabular-nums whitespace-nowrap">
            {activeIndex + 1} / {apps.length} · {apps.length} ứng dụng sẵn sàng
          </span>
          {apps.length > 1 && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handlePrev}
                className="w-8 h-8 rounded-full border border-[#e8eaed] dark:border-[#2a2d32] bg-white dark:bg-[#1a1c1f] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] text-[#3c4043] dark:text-[#e8eaed] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
                aria-label="Ứng dụng nổi bật trước"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-8 h-8 rounded-full border border-[#e8eaed] dark:border-[#2a2d32] bg-white dark:bg-[#1a1c1f] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] text-[#3c4043] dark:text-[#e8eaed] flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
                aria-label="Ứng dụng nổi bật tiếp theo"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Main Spotlight Card */}
      <div className="rounded-2xl overflow-hidden bg-[#f8f9fa] dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left copy & CTA column */}
        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 order-2 lg:order-1">
          <div>
            <div className="flex items-center gap-4 mb-5">
              <AppIcon
                iconKey={activeApp.iconKey}
                iconUrl={activeApp.iconUrl}
                alt={`Icon ${activeApp.name}`}
                size="lg"
              />
              <div className="min-w-0">
                <h3 className="text-xl sm:text-2xl font-semibold tracking-tight text-[#202124] dark:text-[#f1f3f4] truncate">
                  {activeApp.name}
                </h3>
                <p className="mt-1 text-xs sm:text-[13px] text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                  {activeApp.category}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  v{activeApp.version}
                  <span className="mx-1.5" aria-hidden="true">·</span>
                  Web {activeApp.sizeBreakdown.web}
                </p>
                <p className="mt-0.5 text-xs text-[#01875f] dark:text-[#34d399] font-medium truncate">
                  {activeApp.developer} · Tác giả: {activeApp.author}
                </p>
              </div>
            </div>

            <p className="text-sm sm:text-[15px] leading-relaxed text-[#3c4043] dark:text-[#d2d5da] text-balance">
              {activeApp.shortDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onLaunchFullscreen(activeApp)}
              className="h-11 px-5 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 active:scale-[0.99] focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#01875f] dark:focus-visible:ring-offset-[#1a1c1f]"
            >
              <span>Mở ngay</span>
              <ExternalLink className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => onDownloadApp(activeApp)}
              className="h-11 px-4 rounded-lg border border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#202327] text-[#01875f] dark:text-[#34d399] hover:bg-[#e6f4ea]/60 dark:hover:bg-[#0d3126]/60 text-sm font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Tải về ứng dụng</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectApp(activeApp)}
              className="h-11 px-3.5 rounded-lg text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4] hover:bg-[#e8eaed]/60 dark:hover:bg-[#2a2d32] text-sm font-medium inline-flex items-center gap-1 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            >
              <span>Chi tiết</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Right visual preview column */}
        <button
          type="button"
          onClick={() => onSelectApp(activeApp)}
          className="lg:col-span-7 relative aspect-[16/9] lg:aspect-auto lg:min-h-[300px] w-full overflow-hidden group text-left order-1 lg:order-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875f]"
          aria-label={`Xem chi tiết ${activeApp.name}`}
        >
          {!hasImageError ? (
            <img
              key={activeApp.heroImage}
              src={activeApp.heroImage}
              alt={`Giao diện xem trước của ${activeApp.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImageErrorMap((prev) => ({ ...prev, [activeApp.id]: true }))}
              className="w-full h-full object-cover object-top lg:h-full transition-transform duration-300 ease-out group-hover:scale-[1.02]"
            />
          ) : (
            <div
              className="w-full h-full flex flex-col items-center justify-center gap-3 p-6"
              style={{
                background: `linear-gradient(135deg, ${activeApp.accentColor}22, ${activeApp.accentColor}08)`,
              }}
            >
              <AppIcon
                iconKey={activeApp.iconKey}
                iconUrl={activeApp.iconUrl}
                alt={`Icon ${activeApp.name}`}
                size="xl"
              />
              <span className="text-sm font-medium text-[#202124] dark:text-[#f1f3f4]">
                {activeApp.name}
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 via-black/30 to-transparent pointer-events-none" />
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 text-white pointer-events-none">
            <span className="text-xs sm:text-[13px] font-medium truncate">
              {activeApp.screenshots[0]?.title ?? activeApp.name}
            </span>
            <span className="text-xs text-white/85 whitespace-nowrap shrink-0 tabular-nums">
              {activeApp.platforms.join(' · ')}
            </span>
          </div>
        </button>
      </div>

      {/* App switcher strip below spotlight */}
      <div className="mt-3 grid grid-cols-2 lg:grid-cols-4 gap-2 sm:gap-3" role="tablist" aria-label="Chọn ứng dụng nổi bật">
        {apps.map((app, index) => {
          const isSelected = index === activeIndex;
          return (
            <button
              key={app.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setActiveIndex(index)}
              className={`flex items-center gap-3 p-2.5 sm:p-3 rounded-xl text-left border transition-colors min-h-[58px] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f] ${
                isSelected
                  ? 'bg-[#e6f4ea]/70 dark:bg-[#0d3126]/65 border-[#01875f]/40 dark:border-[#00a876]/50'
                  : 'bg-white dark:bg-[#1a1c1f] border-[#e8eaed] dark:border-[#2a2d32] hover:bg-[#f8f9fa] dark:hover:bg-[#222529]'
              }`}
            >
              <AppIcon
                iconKey={app.iconKey}
                iconUrl={app.iconUrl}
                alt={`Icon ${app.name}`}
                size="sm"
              />
              <div className="min-w-0">
                <div
                  className={`text-[13px] font-medium truncate ${
                    isSelected
                      ? 'text-[#016a4a] dark:text-[#6ee7b7]'
                      : 'text-[#202124] dark:text-[#f1f3f4]'
                  }`}
                >
                  {app.name}
                </div>
                <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] truncate tabular-nums">
                  {app.category}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
