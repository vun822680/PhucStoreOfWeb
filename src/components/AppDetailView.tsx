import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Maximize2,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import type { AppItem } from '../types/app';
import { useAuth } from '../contexts/AuthContext';
import { AppIcon } from './AppIcon';
import { ScreenshotFrame } from './ScreenshotFrame';

interface AppDetailViewProps {
  app: AppItem;
  otherApps: AppItem[];
  onBack: () => void;
  onSelectApp: (app: AppItem) => void;
  onOpenDownload: (app: AppItem) => void;
  onLaunchFullscreen: (app: AppItem) => void;
  onNotify?: (text: string, tone?: 'success' | 'info') => void;
}

export function AppDetailView({
  app,
  otherApps,
  onBack,
  onSelectApp,
  onOpenDownload,
  onLaunchFullscreen,
  onNotify,
}: AppDetailViewProps) {
  const { favoriteAppIds, toggleFavorite } = useAuth();
  const isSaved = favoriteAppIds.includes(app.id);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#app/${encodeURIComponent(app.id)}`;
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: `${app.name} — PhucStoreOfWeb`,
          text: app.shortDescription,
          url: shareUrl,
        });
        return;
      } catch (err) {
        if ((err as { name?: string })?.name === 'AbortError') return;
      }
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      onNotify?.(`Đã sao chép liên kết ${app.name}`);
    } catch {
      onNotify?.('Không thể sao chép liên kết lúc này', 'info');
    }
  };
  const [menuOpen, setMenuOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMenuOpen(false);
    setLightboxIndex(null);
  }, [app.id]);

  useEffect(() => {
    if (!menuOpen) return;
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setMenuOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % app.screenshots.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setLightboxIndex((prev) =>
          prev === null ? null : (prev - 1 + app.screenshots.length) % app.screenshots.length
        );
      }
    }
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, app.screenshots.length]);

  const scrollGallery = (direction: 'left' | 'right') => {
    if (!scrollRef.current) return;
    const distance = Math.max(320, scrollRef.current.clientWidth * 0.7);
    scrollRef.current.scrollBy({
      left: direction === 'left' ? -distance : distance,
      behavior: 'smooth',
    });
  };

  return (
    <div className="animate-fade-in">
      {/* Top breadcrumb back action */}
      <div className="mb-6">
        <button
          type="button"
          onClick={onBack}
          className="h-10 px-3 -ml-3 rounded-lg inline-flex items-center gap-2 text-sm font-medium text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Quay lại Cửa hàng</span>
        </button>
      </div>

      {/* Main Play Store Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
        {/* Left Main Content Column */}
        <div className="lg:col-span-8 min-w-0">
          {/* 1. Header: Large Icon, Title, Author & Developer, Spec Strip */}
          <section className="flex flex-col sm:flex-row items-start gap-5 sm:gap-7 pb-7">
            <AppIcon
              iconKey={app.iconKey}
              iconUrl={app.iconUrl}
              alt={`Icon ${app.name}`}
              size="xl"
            />
            <div className="min-w-0 flex-1">
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[#202124] dark:text-[#f1f3f4] text-balance">
                {app.name}
              </h1>
              <p className="mt-1.5 text-sm sm:text-[15px] font-medium text-[#01875f] dark:text-[#34d399]">
                {app.developer}
                <span className="mx-2 text-[#dadce0] dark:text-[#3c4043]" aria-hidden="true">·</span>
                <span className="font-normal text-[#5f6368] dark:text-[#9aa0a6]">
                  Tác giả: {app.author}
                </span>
                <span className="mx-2 text-[#dadce0] dark:text-[#3c4043]" aria-hidden="true">·</span>
                <span className="font-normal text-[#5f6368] dark:text-[#9aa0a6]">
                  {app.category}
                </span>
              </p>

              {/* Play Store horizontal metrics strip */}
              <div className="mt-5 flex flex-wrap items-center gap-y-3 text-left">
                <div className="pr-5 sm:pr-7 border-r border-[#e8eaed] dark:border-[#2a2d32]">
                  <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4] font-mono tabular-nums">
                    v{app.version}
                  </div>
                  <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5">
                    Phiên bản
                  </div>
                </div>

                <div className="px-5 sm:px-7 border-r border-[#e8eaed] dark:border-[#2a2d32]">
                  <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4] tabular-nums">
                    Web {app.sizeBreakdown.web}
                  </div>
                  <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5">
                    Dung lượng nhẹ
                  </div>
                </div>

                <div className="pl-5 sm:pl-7">
                  <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4]">
                    {app.platforms.join(' · ')}
                  </div>
                  <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5">
                    Nền tảng hỗ trợ
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 2. Primary CTA Action Cluster (Play Store emerald green) */}
          <section className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pb-8 border-b border-[#e8eaed] dark:border-[#2a2d32]">
            {/* Split/Chooser button: Mở ứng dụng (Web) */}
            <div className="relative" ref={menuRef}>
              <div className="flex rounded-lg overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => onLaunchFullscreen(app)}
                  className="flex-1 sm:flex-none h-11 px-6 bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
                >
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                  <span>Mở ứng dụng (Web)</span>
                </button>
                <button
                  type="button"
                  onClick={() => setMenuOpen((prev) => !prev)}
                  className="h-11 px-3 bg-[#017854] hover:bg-[#016446] dark:bg-[#009468] dark:hover:bg-[#007f59] text-white border-l border-white/20 inline-flex items-center justify-center transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/80"
                  aria-haspopup="menu"
                  aria-expanded={menuOpen}
                  aria-label="Chọn cách mở ứng dụng web"
                >
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-150 ${menuOpen ? 'rotate-180' : ''}`}
                  />
                </button>
              </div>

              {menuOpen && (
                <div
                  role="menu"
                  className="absolute left-0 mt-2 w-72 rounded-xl bg-white dark:bg-[#1e2023] border border-[#dadce0] dark:border-[#32353b] shadow-xl py-1.5 z-30 animate-scale-in"
                >
                  <button
                    type="button"
                    role="menuitem"
                    onClick={() => {
                      setMenuOpen(false);
                      onLaunchFullscreen(app);
                    }}
                    className="w-full px-4 py-3 text-left flex items-start gap-3 hover:bg-[#f1f3f4] dark:hover:bg-[#282b30] transition-colors"
                  >
                    <Maximize2 className="w-4 h-4 text-[#01875f] dark:text-[#34d399] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[13.5px] font-medium text-[#202124] dark:text-[#f1f3f4]">
                        Mở toàn màn hình trong Store
                      </div>
                      <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5">
                        Có thanh điều hướng nhỏ để quay lại cửa hàng
                      </div>
                    </div>
                  </button>

                  <a
                    href={app.webUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    role="menuitem"
                    onClick={() => setMenuOpen(false)}
                    className="w-full px-4 py-3 text-left flex items-start gap-3 hover:bg-[#f1f3f4] dark:hover:bg-[#282b30] transition-colors"
                  >
                    <ExternalLink className="w-4 h-4 text-[#01875f] dark:text-[#34d399] mt-0.5 shrink-0" />
                    <div>
                      <div className="text-[13.5px] font-medium text-[#202124] dark:text-[#f1f3f4]">
                        Mở trong tab trình duyệt mới
                      </div>
                      <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5">
                        Chạy độc lập với hiệu năng tối đa
                      </div>
                    </div>
                  </a>
                </div>
              )}
            </div>

            {/* Secondary button: Tải về ứng dụng */}
            <button
              type="button"
              onClick={() => onOpenDownload(app)}
              className="h-11 px-6 rounded-lg border border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#1a1c1f] hover:bg-[#f8f9fa] dark:hover:bg-[#24272c] text-[#01875f] dark:text-[#34d399] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Tải về ứng dụng</span>
            </button>

            <button
              type="button"
              onClick={() => {
                const nextSaved = !isSaved;
                void toggleFavorite(app.id);
                onNotify?.(
                  nextSaved ? `Đã lưu ${app.name} vào yêu thích` : `Đã bỏ lưu ${app.name}`,
                  nextSaved ? 'success' : 'info'
                );
              }}
              className={`h-11 px-4 rounded-lg border text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f] ${
                isSaved
                  ? 'border-[#01875f]/40 dark:border-[#00a876]/50 bg-[#e6f4ea]/70 dark:bg-[#0d3126]/65 text-[#016a4a] dark:text-[#6ee7b7]'
                  : 'border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#1a1c1f] text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023]'
              }`}
              aria-pressed={isSaved}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} aria-hidden="true" />
              <span>{isSaved ? 'Đã lưu' : 'Lưu'}</span>
            </button>

            <button
              type="button"
              onClick={() => void handleShare()}
              className="h-11 px-3.5 rounded-lg border border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#1a1c1f] text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
              aria-label={`Chia sẻ ${app.name}`}
            >
              <Share2 className="w-4 h-4" aria-hidden="true" />
              <span>Chia sẻ</span>
            </button>

            <a
              href={app.webUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-11 px-3 rounded-lg text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <span>Tab mới</span>
              <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
          </section>

          {/* 3. Screenshots Horizontal Scroll Carousel */}
          <section className="py-8 border-b border-[#e8eaed] dark:border-[#2a2d32]">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h2 className="text-lg sm:text-xl font-semibold text-[#202124] dark:text-[#f1f3f4]">
                Ảnh xem trước
              </h2>
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => scrollGallery('left')}
                  className="w-9 h-9 rounded-full border border-[#dadce0] dark:border-[#3c4043] flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] transition-colors"
                  aria-label="Cuộn ảnh sang trái"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollGallery('right')}
                  className="w-9 h-9 rounded-full border border-[#dadce0] dark:border-[#3c4043] flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] transition-colors"
                  aria-label="Cuộn ảnh sang phải"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div
              ref={scrollRef}
              className="flex gap-4 overflow-x-auto store-scroll pb-3 snap-x snap-mandatory"
            >
              {app.screenshots.map((shot, idx) => (
                <button
                  key={shot.id}
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="w-[82vw] sm:w-[360px] md:w-[390px] shrink-0 snap-start text-left rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f] cursor-zoom-in"
                  aria-label={`Phóng to ảnh xem trước: ${shot.title}`}
                >
                  <ScreenshotFrame app={app} screenshot={shot} index={idx} />
                </button>
              ))}
            </div>
          </section>

          {/* 4. Giới thiệu về ứng dụng này */}
          <section className="py-8 border-b border-[#e8eaed] dark:border-[#2a2d32]">
            <h2 className="text-lg sm:text-xl font-semibold text-[#202124] dark:text-[#f1f3f4] mb-3.5">
              Giới thiệu về ứng dụng này
            </h2>
            <p className="text-[15px] leading-relaxed text-[#3c4043] dark:text-[#d2d5da] max-w-3xl">
              {app.fullDescription}
            </p>

            <h3 className="text-[15px] font-semibold text-[#202124] dark:text-[#f1f3f4] mt-6 mb-3">
              Tính năng nổi bật
            </h3>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3">
              {app.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[#3c4043] dark:text-[#d2d5da]"
                >
                  <CheckCircle2
                    className="w-4 h-4 text-[#01875f] dark:text-[#34d399] shrink-0 mt-1"
                    aria-hidden="true"
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* Có gì mới */}
          <section className="py-8 border-b border-[#e8eaed] dark:border-[#2a2d32]">
            <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3.5">
              <h2 className="text-lg sm:text-xl font-semibold text-[#202124] dark:text-[#f1f3f4] inline-flex items-center gap-2">
                <Sparkles className="w-[18px] h-[18px] text-[#01875f] dark:text-[#34d399]" aria-hidden="true" />
                <span>Có gì mới</span>
              </h2>
              <span className="text-xs text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                Phiên bản {app.version} · Cập nhật {app.updatedAt}
              </span>
            </div>
            <ul className="space-y-2 text-sm text-[#3c4043] dark:text-[#d2d5da] leading-relaxed list-disc pl-5">
              {app.whatsNew.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>
          </section>

          {/* Technical Specs Summary */}
          <section className="py-8">
            <h2 className="text-lg sm:text-xl font-semibold text-[#202124] dark:text-[#f1f3f4] mb-4">
              Thông tin kỹ thuật
            </h2>
            <dl className="grid grid-cols-2 sm:grid-cols-3 gap-x-6 gap-y-5 text-sm">
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Tác giả</dt>
                <dd className="mt-1 font-medium text-[#202124] dark:text-[#f1f3f4]">
                  {app.author}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Nhà phát triển</dt>
                <dd className="mt-1 font-medium text-[#202124] dark:text-[#f1f3f4]">
                  {app.developer}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Phiên bản</dt>
                <dd className="mt-1 font-medium font-mono text-[#202124] dark:text-[#f1f3f4] tabular-nums">
                  {app.version}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Ngày cập nhật</dt>
                <dd className="mt-1 font-medium text-[#202124] dark:text-[#f1f3f4] tabular-nums">
                  {app.updatedAt}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Danh mục</dt>
                <dd className="mt-1 font-medium text-[#202124] dark:text-[#f1f3f4]">
                  {app.category}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Dung lượng Web / PWA</dt>
                <dd className="mt-1 font-medium text-[#202124] dark:text-[#f1f3f4] tabular-nums">
                  {app.sizeBreakdown.web}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Dung lượng Windows (.exe)</dt>
                <dd className="mt-1 font-medium text-[#202124] dark:text-[#f1f3f4] tabular-nums">
                  {app.sizeBreakdown.pc}
                  {!app.exeUrl && !app.exePortableUrl && (
                    <span className="ml-1.5 text-xs font-normal text-[#5f6368] dark:text-[#9aa0a6]">
                      (Sắp có)
                    </span>
                  )}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Dung lượng Android (.apk)</dt>
                <dd className="mt-1 font-medium text-[#202124] dark:text-[#f1f3f4] tabular-nums">
                  {app.sizeBreakdown.apk}
                  {!app.apkUrl && (
                    <span className="ml-1.5 text-xs font-normal text-[#5f6368] dark:text-[#9aa0a6]">
                      (Sắp có)
                    </span>
                  )}
                </dd>
              </div>
            </dl>
          </section>
        </div>

        {/* Right Sidebar: Other apps in ecosystem */}
        <aside className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 className="text-base font-semibold text-[#202124] dark:text-[#f1f3f4] mb-4">
              Ứng dụng khác trong hệ sinh thái
            </h2>
            <div className="space-y-1">
              {otherApps.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectApp(item)}
                  className="w-full p-3 -mx-3 rounded-xl flex items-center gap-3.5 text-left hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
                >
                  <AppIcon
                    iconKey={item.iconKey}
                    iconUrl={item.iconUrl}
                    alt={`Icon ${item.name}`}
                    size="md"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4] truncate">
                      {item.name}
                    </div>
                    <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5 truncate tabular-nums">
                      {item.category}
                      <span className="mx-1.5" aria-hidden="true">·</span>
                      v{item.version}
                    </div>
                    <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5 truncate">
                      Web {item.sizeBreakdown.web}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>

      {/* Screenshot Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label="Xem ảnh phóng to"
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-white dark:bg-[#1a1c1f] rounded-2xl p-4 sm:p-6 shadow-2xl animate-scale-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4] truncate">
                {app.name} — {app.screenshots[lightboxIndex].title}
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                className="w-9 h-9 rounded-full flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32]"
                aria-label="Đóng ảnh xem trước"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <ScreenshotFrame
              app={app}
              screenshot={app.screenshots[lightboxIndex]}
              index={lightboxIndex}
              expanded
            />

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-[#e8eaed] dark:border-[#2a2d32]">
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + app.screenshots.length) % app.screenshots.length
                  )
                }
                className="h-9 px-3.5 rounded-lg inline-flex items-center gap-1.5 text-sm font-medium text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32]"
              >
                <ChevronLeft className="w-4 h-4" />
                <span>Trước</span>
              </button>
              <span className="text-xs text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                {lightboxIndex + 1} / {app.screenshots.length}
              </span>
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % app.screenshots.length)
                }
                className="h-9 px-3.5 rounded-lg inline-flex items-center gap-1.5 text-sm font-medium text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32]"
              >
                <span>Tiếp</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
