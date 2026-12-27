import { useEffect, useRef } from 'react';
import { Download, Info, Moon, RefreshCw, Search, Sun, X } from 'lucide-react';
import { StoreLogo } from './StoreLogo';
import { UserMenu } from './UserMenu';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onGoHome: () => void;
  onOpenAbout: () => void;
  onCheckUpdates: () => void;
  onOpenStoreInstall: () => void;
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onFilterFavorites: () => void;
  onNotify?: (text: string, tone?: 'success' | 'info') => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isCheckingUpdates: boolean;
  hasUpdate: boolean;
  showSearchInHeader: boolean;
  isInstalled: boolean;
}

export function Header({
  searchQuery,
  onSearchChange,
  onGoHome,
  onOpenAbout,
  onCheckUpdates,
  onOpenStoreInstall,
  onOpenAuth,
  onFilterFavorites,
  onNotify,
  isDark,
  onToggleTheme,
  isCheckingUpdates,
  hasUpdate,
  showSearchInHeader,
  isInstalled,
}: HeaderProps) {
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    function handleShortcut(e: KeyboardEvent) {
      const target = e.target as HTMLElement | null;
      const isInputFocused =
        target?.tagName === 'INPUT' ||
        target?.tagName === 'TEXTAREA' ||
        target?.tagName === 'SELECT' ||
        target?.isContentEditable;

      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
      } else if (e.key === '/' && !isInputFocused) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#131416]/95 backdrop-blur-md border-b border-[#e8eaed] dark:border-[#2a2d32] transition-colors">
      <div className="max-w-[1280px] mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2 sm:gap-5">
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={onGoHome}
          className="text-left whitespace-nowrap shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f] dark:focus-visible:ring-[#00a876] py-1"
          aria-label="Về trang chủ PhucStoreOfWeb"
        >
          <span className="hidden sm:inline-flex">
            <StoreLogo size="md" />
          </span>
          <span className="sm:hidden inline-flex items-center gap-2">
            <StoreLogo size="sm" showWordmark={false} />
            <span className="text-[15px] font-bold tracking-tight text-[#202124] dark:text-[#f1f3f4]">
              Phuc<span className="text-[#01875f] dark:text-[#34d399]">Store</span>
            </span>
          </span>
        </button>

        {/* Zone 2: Desktop Search Bar */}
        {showSearchInHeader ? (
          <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center relative">
            <Search
              className="w-4 h-4 text-[#5f6368] dark:text-[#9aa0a6] absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm ứng dụng, công cụ, lập trình..."
              className="w-full h-10 pl-11 pr-16 rounded-full bg-[#f1f3f4] dark:bg-[#1e2023] text-sm text-[#202124] dark:text-[#f1f3f4] placeholder:text-[#5f6368] dark:placeholder:text-[#9aa0a6] border border-transparent focus:border-[#01875f] dark:focus:border-[#00a876] focus:bg-white dark:focus:bg-[#1a1c1f] focus:outline-none transition-colors"
              aria-label="Tìm kiếm ứng dụng"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="w-7 h-7 rounded-full absolute right-2 flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-black/5 dark:hover:bg-white/10"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            ) : (
              <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-mono text-[#5f6368] dark:text-[#9aa0a6] bg-white/80 dark:bg-[#2a2d32] border border-[#dadce0] dark:border-[#3c4043] rounded absolute right-3 pointer-events-none">
                Ctrl K
              </kbd>
            )}
          </div>
        ) : (
          <div className="hidden md:block flex-1" />
        )}

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {!isInstalled && (
            <button
              type="button"
              onClick={onOpenStoreInstall}
              className="h-9 sm:h-10 px-2.5 sm:px-3 rounded-full border border-[#01875f]/30 dark:border-[#00a876]/40 bg-[#e6f4ea]/70 dark:bg-[#0d3126]/65 hover:bg-[#e6f4ea] dark:hover:bg-[#0d3126] text-[#016a4a] dark:text-[#6ee7b7] text-xs sm:text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
              aria-label="Cài ứng dụng PhucStoreOfWeb ra màn hình chính"
              title="Cài ứng dụng ra màn hình chính"
            >
              <Download className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
              <span className="hidden xl:inline">Cài ứng dụng</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenAbout}
            className="hidden lg:inline-flex h-10 px-2.5 rounded-full items-center justify-center text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label="Thông tin và giới thiệu PhucStoreOfWeb"
            title="Thông tin & Giới thiệu"
          >
            <Info className="w-[18px] h-[18px] text-[#5f6368] dark:text-[#9aa0a6]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onCheckUpdates}
            className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] active:scale-[0.98] transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label={hasUpdate ? 'Có bản cập nhật mới — nhấn để cập nhật' : 'Kiểm tra cập nhật hệ thống'}
            title={hasUpdate ? 'Có bản cập nhật mới!' : 'Kiểm tra cập nhật'}
          >
            <RefreshCw
              className={`w-[18px] h-[18px] text-[#01875f] dark:text-[#00a876] ${isCheckingUpdates ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            {hasUpdate && (
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-amber-500 ring-2 ring-white dark:ring-[#131416]"
              />
            )}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] active:scale-[0.98] transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
            title={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
          >
            {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>

          <UserMenu
            onOpenAuth={onOpenAuth}
            onOpenStoreInstall={onOpenStoreInstall}
            onFilterFavorites={onFilterFavorites}
            onNotify={onNotify}
            isInstalled={isInstalled}
          />
        </div>
      </div>
    </header>
  );
}
