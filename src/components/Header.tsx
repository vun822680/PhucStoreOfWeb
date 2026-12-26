import { Info, Moon, RefreshCw, Search, Sun, X } from 'lucide-react';
import { StoreLogo } from './StoreLogo';

interface HeaderProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  onGoHome: () => void;
  onOpenAbout: () => void;
  onCheckUpdates: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  isCheckingUpdates: boolean;
  showSearchInHeader: boolean;
}

export function Header({
  searchQuery,
  onSearchChange,
  onGoHome,
  onOpenAbout,
  onCheckUpdates,
  isDark,
  onToggleTheme,
  isCheckingUpdates,
  showSearchInHeader,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-40 h-16 bg-white/95 dark:bg-[#131416]/95 backdrop-blur-md border-b border-[#e8eaed] dark:border-[#2a2d32] transition-colors">
      <div className="max-w-[1280px] mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3 sm:gap-6">
        {/* Zone 1: Redesigned PhucStoreOfWeb Brand mark */}
        <button
          type="button"
          onClick={onGoHome}
          className="text-left whitespace-nowrap shrink-0 rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f] dark:focus-visible:ring-[#00a876] py-1"
          aria-label="Về trang chủ PhucStoreOfWeb"
        >
          <StoreLogo size="md" />
        </button>

        {/* Zone 2: Desktop Search Bar */}
        {showSearchInHeader ? (
          <div className="hidden md:flex flex-1 max-w-md lg:max-w-lg items-center relative">
            <Search
              className="w-4 h-4 text-[#5f6368] dark:text-[#9aa0a6] absolute left-4 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Tìm ứng dụng, công cụ, lập trình..."
              className="w-full h-10 pl-11 pr-10 rounded-full bg-[#f1f3f4] dark:bg-[#1e2023] text-sm text-[#202124] dark:text-[#f1f3f4] placeholder:text-[#5f6368] dark:placeholder:text-[#9aa0a6] border border-transparent focus:border-[#01875f] dark:focus:border-[#00a876] focus:bg-white dark:focus:bg-[#1a1c1f] focus:outline-none transition-colors"
              aria-label="Tìm kiếm ứng dụng"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                className="w-7 h-7 rounded-full absolute right-2 flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-black/5 dark:hover:bg-white/10"
                aria-label="Xóa từ khóa tìm kiếm"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        ) : (
          <div className="hidden md:block flex-1" />
        )}

        {/* Zone 3: Compact actions (Giới thiệu, Cập nhật, Theme toggle) */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAbout}
            className="h-10 px-2.5 sm:px-3 rounded-full inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label="Thông tin và giới thiệu PhucStoreOfWeb"
            title="Thông tin & Giới thiệu"
          >
            <Info className="w-4 h-4 text-[#5f6368] dark:text-[#9aa0a6]" aria-hidden="true" />
            <span className="hidden lg:inline">Giới thiệu</span>
          </button>

          <button
            type="button"
            onClick={onCheckUpdates}
            className="h-10 px-2.5 sm:px-3 rounded-full inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-medium text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] active:scale-[0.98] transition-all whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label="Kiểm tra cập nhật hệ thống"
            title="Kiểm tra cập nhật"
          >
            <RefreshCw
              className={`w-4 h-4 text-[#01875f] dark:text-[#00a876] ${isCheckingUpdates ? 'animate-spin' : ''}`}
              aria-hidden="true"
            />
            <span className="hidden sm:inline">Cập nhật</span>
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className="w-10 h-10 rounded-full inline-flex items-center justify-center text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#1e2023] active:scale-[0.98] transition-all shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            aria-label={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
            title={isDark ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
          >
            {isDark ? <Sun className="w-[18px] h-[18px]" /> : <Moon className="w-[18px] h-[18px]" />}
          </button>
        </div>
      </div>
    </header>
  );
}
