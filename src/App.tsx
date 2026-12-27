import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpDown, Bookmark, Search, X } from 'lucide-react';
import appsData from './data/apps.json';
import type { AppCategory, AppItem } from './types/app';
import { useAuth } from './contexts/AuthContext';
import { useAppUpdate } from './hooks/useAppUpdate';
import { usePWAInstall } from './hooks/usePWAInstall';
import { Header } from './components/Header';
import { FeaturedSpotlight } from './components/FeaturedSpotlight';
import { AppCard } from './components/AppCard';
import { AppDetailView } from './components/AppDetailView';
import { AboutStoreSection } from './components/AboutStoreSection';
import { DownloadModal } from './components/DownloadModal';
import { UpdateCheckModal } from './components/UpdateCheckModal';
import { UpdateBanner } from './components/UpdateBanner';
import { FullscreenAppViewer } from './components/FullscreenAppViewer';
import { AuthModal } from './components/AuthModal';
import { PWAInstallModal } from './components/PWAInstallModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { Toast, type ToastMessage } from './components/Toast';

type SortOption = 'default' | 'updated' | 'name';

function parseDateVi(dateStr: string): number {
  const parts = dateStr.split('/').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) return 0;
  return new Date(parts[2], parts[1] - 1, parts[0]).getTime();
}

const APPS = appsData as AppItem[];

const CATEGORIES: AppCategory[] = [
  'Tất cả',
  'Công cụ đa năng',
  'Tiện ích cá nhân',
  'Lập trình',
  'Game & AI',
];

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const saved = localStorage.getItem('vun-store-theme');
    if (saved === 'dark') return true;
    if (saved === 'light') return false;
    return window.matchMedia('(prefers-color-scheme: dark)').matches;
  } catch {
    return false;
  }
}

function getAppIdFromHash(): string | null {
  if (typeof window === 'undefined') return null;
  const match = window.location.hash.match(/^#app\/(.+)$/);
  return match ? decodeURIComponent(match[1]) : null;
}

export default function App() {
  const { favoriteAppIds, toggleFavorite } = useAuth();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const {
    hasUpdate,
    showUpdateBanner,
    isChecking: isCheckingUpdates,
    lastChecked,
    checkForUpdate,
    applyUpdate,
    dismissBanner,
  } = useAppUpdate();

  const [isDark, setIsDark] = useState<boolean>(getInitialTheme);
  const [activeCategory, setActiveCategory] = useState<AppCategory>('Tất cả');
  const [onlyFavorites, setOnlyFavorites] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>('default');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(getAppIdFromHash);
  const [downloadApp, setDownloadApp] = useState<AppItem | null>(null);
  const [fullscreenApp, setFullscreenApp] = useState<AppItem | null>(null);
  const [isUpdateModalOpen, setIsUpdateModalOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authModalMode, setAuthModalMode] = useState<'login' | 'signup'>('login');
  const [pwaModalOpen, setPwaModalOpen] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((text: string, tone: 'success' | 'info' = 'success') => {
    setToast({ id: Date.now(), text, tone });
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToast(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Sync Tailwind dark mode class and persist choice
  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      localStorage.setItem('vun-store-theme', isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', isDark ? '#131416' : '#01875f');
    }
  }, [isDark]);

  // Sync browser hash navigation (Back / Forward)
  useEffect(() => {
    function handleHashChange() {
      setSelectedAppId(getAppIdFromHash());
    }
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const selectedApp = useMemo(
    () => (selectedAppId ? APPS.find((a) => a.id === selectedAppId) ?? null : null),
    [selectedAppId]
  );

  const featuredApps = useMemo(() => APPS.filter((a) => a.featured), []);

  const filteredApps = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = APPS.filter((app) => {
      if (onlyFavorites && !favoriteAppIds.includes(app.id)) return false;
      const matchesCategory = activeCategory === 'Tất cả' || app.category === activeCategory;
      if (!matchesCategory) return false;
      if (!query) return true;
      const haystack = [
        app.name,
        app.category,
        app.author,
        app.developer,
        app.shortDescription,
        app.fullDescription,
        ...app.features,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(query);
    });
    if (sortBy === 'updated') {
      return [...list].sort((a, b) => parseDateVi(b.updatedAt) - parseDateVi(a.updatedAt));
    }
    if (sortBy === 'name') {
      return [...list].sort((a, b) => a.name.localeCompare(b.name, 'vi'));
    }
    return list;
  }, [activeCategory, searchQuery, onlyFavorites, favoriteAppIds, sortBy]);

  const handleToggleSaveApp = useCallback(
    (app: AppItem) => {
      const nextSaved = !favoriteAppIds.includes(app.id);
      void toggleFavorite(app.id);
      showToast(
        nextSaved ? `Đã lưu ${app.name} vào yêu thích` : `Đã bỏ lưu ${app.name}`,
        nextSaved ? 'success' : 'info'
      );
    },
    [favoriteAppIds, showToast, toggleFavorite]
  );

  const otherApps = useMemo(
    () => (selectedApp ? APPS.filter((a) => a.id !== selectedApp.id) : []),
    [selectedApp]
  );

  const handleSelectApp = (app: AppItem) => {
    setSelectedAppId(app.id);
    window.location.hash = `app/${encodeURIComponent(app.id)}`;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoHome = () => {
    setSelectedAppId(null);
    if (window.location.hash) {
      window.history.pushState('', document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenAbout = () => {
    const scrollToAbout = () => {
      const el = document.getElementById('about-phucstore');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    };

    if (selectedAppId) {
      setSelectedAppId(null);
      if (window.location.hash) {
        window.history.pushState('', document.title, window.location.pathname + window.location.search);
      }
      window.setTimeout(scrollToAbout, 80);
    } else {
      scrollToAbout();
    }
  };

  const handleOpenStoreInstall = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (accepted) return;
    }
    setPwaModalOpen(true);
  };

  const handleOpenAuth = (mode: 'login' | 'signup') => {
    setAuthModalMode(mode);
    setAuthModalOpen(true);
  };

  const handleFilterFavorites = () => {
    setActiveCategory('Tất cả');
    setOnlyFavorites(true);
    setSearchQuery('');
    handleGoHome();
  };

  const handleCheckUpdates = () => {
    setIsUpdateModalOpen(true);
    void checkForUpdate();
  };

  const isFiltering = onlyFavorites || activeCategory !== 'Tất cả' || searchQuery.trim().length > 0;

  return (
    <div className="min-h-screen flex flex-col bg-white dark:bg-[#131416] text-[#202124] dark:text-[#f1f3f4] transition-colors">
      <Header
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          if (selectedApp) {
            handleGoHome();
          }
        }}
        onGoHome={() => {
          setOnlyFavorites(false);
          handleGoHome();
        }}
        onOpenAbout={handleOpenAbout}
        onCheckUpdates={handleCheckUpdates}
        onOpenStoreInstall={() => void handleOpenStoreInstall()}
        onOpenAuth={handleOpenAuth}
        onFilterFavorites={handleFilterFavorites}
        onNotify={showToast}
        isDark={isDark}
        onToggleTheme={() => setIsDark((prev) => !prev)}
        isCheckingUpdates={isCheckingUpdates}
        hasUpdate={hasUpdate}
        showSearchInHeader={true}
        isInstalled={isInstalled}
      />

      <main className="flex-1 w-full max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-16">
        {selectedApp ? (
          <AppDetailView
            app={selectedApp}
            otherApps={otherApps}
            onBack={handleGoHome}
            onSelectApp={handleSelectApp}
            onOpenDownload={(app) => setDownloadApp(app)}
            onLaunchFullscreen={(app) => setFullscreenApp(app)}
            onNotify={showToast}
          />
        ) : (
          <div className="animate-fade-in">
            {/* Mobile search input */}
            <div className="md:hidden mb-5 relative">
              <Search
                className="w-4 h-4 text-[#5f6368] dark:text-[#9aa0a6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm ứng dụng, công cụ, lập trình..."
                className="w-full h-11 pl-11 pr-10 rounded-full bg-[#f1f3f4] dark:bg-[#1e2023] text-sm text-[#202124] dark:text-[#f1f3f4] placeholder:text-[#5f6368] dark:placeholder:text-[#9aa0a6] border border-transparent focus:border-[#01875f] dark:focus:border-[#00a876] focus:bg-white dark:focus:bg-[#1a1c1f] focus:outline-none transition-colors"
                aria-label="Tìm kiếm ứng dụng"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="w-8 h-8 rounded-full absolute right-1.5 top-1/2 -translate-y-1/2 flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6]"
                  aria-label="Xóa từ khóa tìm kiếm"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Category filter bar */}
            <nav
              aria-label="Lọc danh mục ứng dụng"
              className="mb-8 border-b border-[#e8eaed] dark:border-[#2a2d32] overflow-x-auto no-scrollbar"
            >
              <div className="flex items-center gap-1 sm:gap-2 min-w-max">
                {CATEGORIES.map((category) => {
                  const isActive = !onlyFavorites && activeCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => {
                        setOnlyFavorites(false);
                        setActiveCategory(category);
                      }}
                      aria-pressed={isActive}
                      className={`relative h-11 px-3.5 sm:px-4 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875f] ${
                        isActive
                          ? 'text-[#01875f] dark:text-[#34d399]'
                          : 'text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4]'
                      }`}
                    >
                      <span>{category}</span>
                      {isActive && (
                        <span
                          className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-[#01875f] dark:bg-[#00a876]"
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}

                <button
                  type="button"
                  onClick={() => setOnlyFavorites((prev) => !prev)}
                  aria-pressed={onlyFavorites}
                  className={`relative h-11 px-3.5 sm:px-4 text-sm font-medium whitespace-nowrap shrink-0 inline-flex items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#01875f] ${
                    onlyFavorites
                      ? 'text-[#01875f] dark:text-[#34d399]'
                      : 'text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4]'
                  }`}
                >
                  <Bookmark className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-current' : ''}`} aria-hidden="true" />
                  <span>Đã lưu ({favoriteAppIds.length})</span>
                  {onlyFavorites && (
                    <span
                      className="absolute bottom-0 left-2 right-2 h-[3px] rounded-t-full bg-[#01875f] dark:bg-[#00a876]"
                      aria-hidden="true"
                    />
                  )}
                </button>
              </div>
            </nav>

            {/* Featured spotlight shown when not actively searching/filtering */}
            {!isFiltering && (
              <FeaturedSpotlight
                apps={featuredApps}
                onSelectApp={handleSelectApp}
                onDownloadApp={(app) => setDownloadApp(app)}
                onLaunchFullscreen={(app) => setFullscreenApp(app)}
              />
            )}

            {/* Main App Catalog Grid */}
            <section aria-labelledby="catalog-heading">
              <div className="flex items-end justify-between gap-4 mb-4">
                <div>
                  <h2
                    id="catalog-heading"
                    className="text-xl sm:text-[22px] font-semibold tracking-tight text-[#202124] dark:text-[#f1f3f4]"
                  >
                    {onlyFavorites
                      ? 'Ứng dụng đã lưu'
                      : activeCategory === 'Tất cả'
                      ? 'Khám phá ứng dụng'
                      : activeCategory}
                  </h2>
                  {searchQuery.trim() && (
                    <p className="text-xs sm:text-[13px] text-[#5f6368] dark:text-[#9aa0a6] mt-1">
                      Kết quả cho &ldquo;{searchQuery.trim()}&rdquo;
                    </p>
                  )}
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {isFiltering && (
                    <button
                      type="button"
                      onClick={() => {
                        setOnlyFavorites(false);
                        setActiveCategory('Tất cả');
                        setSearchQuery('');
                      }}
                      className="text-xs sm:text-[13px] font-medium text-[#01875f] dark:text-[#34d399] hover:underline whitespace-nowrap shrink-0"
                    >
                      Xóa bộ lọc
                    </button>
                  )}

                  <label className="inline-flex items-center gap-1.5 h-9 px-2.5 rounded-lg border border-[#e8eaed] dark:border-[#2a2d32] bg-[#f8f9fa] dark:bg-[#1a1c1f] text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                    <ArrowUpDown className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Sắp xếp danh sách ứng dụng"
                      className="bg-transparent text-[#202124] dark:text-[#f1f3f4] font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="default" className="bg-white dark:bg-[#1a1c1f]">
                        Mặc định
                      </option>
                      <option value="updated" className="bg-white dark:bg-[#1a1c1f]">
                        Mới cập nhật
                      </option>
                      <option value="name" className="bg-white dark:bg-[#1a1c1f]">
                        Tên A → Z
                      </option>
                    </select>
                  </label>
                </div>
              </div>

              {filteredApps.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                  {filteredApps.map((app) => (
                    <AppCard
                      key={app.id}
                      app={app}
                      isSaved={favoriteAppIds.includes(app.id)}
                      onToggleSave={handleToggleSaveApp}
                      onSelect={handleSelectApp}
                      onQuickOpen={(item) => setFullscreenApp(item)}
                      onDownload={(item) => setDownloadApp(item)}
                    />
                  ))}
                </div>
              ) : (
                <div className="py-16 px-6 rounded-2xl bg-[#f8f9fa] dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] text-center">
                  <p className="text-base font-medium text-[#202124] dark:text-[#f1f3f4]">
                    {onlyFavorites
                      ? 'Bạn chưa lưu ứng dụng nào'
                      : 'Không tìm thấy ứng dụng phù hợp'}
                  </p>
                  <p className="text-sm text-[#5f6368] dark:text-[#9aa0a6] mt-1.5">
                    {onlyFavorites
                      ? 'Mở trang chi tiết ứng dụng và nhấn nút "Lưu" để đồng bộ vào tài khoản.'
                      : 'Hãy thử từ khóa khác hoặc chọn lại danh mục "Tất cả".'}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setOnlyFavorites(false);
                      setActiveCategory('Tất cả');
                      setSearchQuery('');
                    }}
                    className="mt-5 h-10 px-5 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium transition-colors"
                  >
                    Xem tất cả ứng dụng
                  </button>
                </div>
              )}
            </section>

            {/* About & Author / Developer Section */}
            <AboutStoreSection
              appCount={APPS.length}
              onOpenStoreInstall={() => void handleOpenStoreInstall()}
            />
          </div>
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#e8eaed] dark:border-[#2a2d32] bg-[#f8f9fa] dark:bg-[#16181b]">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#5f6368] dark:text-[#9aa0a6]">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <span className="font-semibold text-[#202124] dark:text-[#f1f3f4]">PhucStoreOfWeb</span>
            <span aria-hidden="true">·</span>
            <span>Tác giả & Nhà phát triển: Phúc</span>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={handleOpenAbout}
              className="hover:text-[#01875f] dark:hover:text-[#34d399] transition-colors"
            >
              Thông tin & Giới thiệu
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => void handleOpenStoreInstall()}
              className="hover:text-[#01875f] dark:hover:text-[#34d399] transition-colors"
            >
              Cài ứng dụng
            </button>
          </div>
          <div className="tabular-nums">
            © 2026 PhucStoreOfWeb · {APPS.length} ứng dụng
          </div>
        </div>
      </footer>

      {/* Auth Modal (Google + Email/Password) */}
      <AuthModal
        isOpen={authModalOpen}
        initialMode={authModalMode}
        onClose={() => setAuthModalOpen(false)}
      />

      {/* PWA Install Modal (Home Screen logo for Desktop & Mobile) */}
      <PWAInstallModal
        isOpen={pwaModalOpen}
        isInstallable={isInstallable}
        isInstalled={isInstalled}
        isIOS={isIOS}
        onTriggerInstall={install}
        onClose={() => setPwaModalOpen(false)}
      />

      {/* App Download / PWA Modal */}
      <DownloadModal app={downloadApp} onClose={() => setDownloadApp(null)} />

      {/* Update Check Modal */}
      <UpdateCheckModal
        isOpen={isUpdateModalOpen}
        isChecking={isCheckingUpdates}
        hasUpdate={hasUpdate}
        lastChecked={lastChecked}
        apps={APPS}
        onRecheck={() => void checkForUpdate()}
        onApplyUpdate={() => void applyUpdate()}
        onClose={() => setIsUpdateModalOpen(false)}
      />

      {/* Live App Update Notification Banner */}
      <UpdateBanner
        visible={showUpdateBanner}
        onUpdate={() => void applyUpdate()}
        onDismiss={dismissBanner}
      />

      {/* Fullscreen Embedded Web App Viewer */}
      {fullscreenApp && (
        <FullscreenAppViewer app={fullscreenApp} onClose={() => setFullscreenApp(null)} />
      )}

      {/* Offline Connectivity Indicator */}
      <OfflineIndicator />

      {/* Action Feedback Toast */}
      <Toast toast={toast} onDismiss={() => setToast(null)} />
    </div>
  );
}
