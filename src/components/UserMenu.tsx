import { useEffect, useRef, useState, type FormEvent } from 'react';
import {
  Bookmark,
  Check,
  Download,
  Loader2,
  LogIn,
  LogOut,
  MailWarning,
  Pencil,
  ShieldCheck,
  X,
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

interface UserMenuProps {
  onOpenAuth: (mode: 'login' | 'signup') => void;
  onOpenStoreInstall: () => void;
  onFilterFavorites: () => void;
  onNotify?: (text: string, tone?: 'success' | 'info') => void;
  isInstalled: boolean;
}

export function UserMenu({
  onOpenAuth,
  onOpenStoreInstall,
  onFilterFavorites,
  onNotify,
  isInstalled,
}: UserMenuProps) {
  const {
    user,
    profile,
    authReady,
    favoriteAppIds,
    updateDisplayName,
    logout,
    resendVerification,
  } = useAuth();
  const [open, setOpen] = useState(false);
  const [avatarError, setAvatarError] = useState(false);
  const [resent, setResent] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const [draftName, setDraftName] = useState('');
  const [savingName, setSavingName] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setAvatarError(false);
  }, [profile?.photoURL, user?.photoURL]);

  useEffect(() => {
    if (!open) {
      setIsEditingName(false);
      return;
    }
    function handleOutside(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') setOpen(false);
    }
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  if (!authReady) {
    return (
      <div className="w-9 h-9 rounded-full bg-[#f1f3f4] dark:bg-[#1e2023] shrink-0" aria-hidden="true" />
    );
  }

  if (!user) {
    return (
      <button
        type="button"
        onClick={() => onOpenAuth('login')}
        className="h-9 sm:h-10 px-3 sm:px-3.5 rounded-full bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-xs sm:text-[13px] font-medium inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#01875f] dark:focus-visible:ring-offset-[#131416]"
        aria-label="Đăng nhập tài khoản"
      >
        <LogIn className="w-3.5 h-3.5 sm:w-4 sm:h-4" aria-hidden="true" />
        <span className="hidden sm:inline">Đăng nhập</span>
      </button>
    );
  }

  const displayName = profile?.displayName ?? user.displayName ?? 'Thành viên';
  const email = profile?.email ?? user.email ?? '';
  const photoURL = profile?.photoURL ?? user.photoURL ?? '';
  const initial = (displayName.trim().charAt(0) || email.charAt(0) || 'U').toUpperCase();

  const handleSaveName = async (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draftName.trim();
    if (!cleaned || cleaned.length > 80) return;
    setSavingName(true);
    try {
      await updateDisplayName(cleaned);
      setIsEditingName(false);
      onNotify?.('Đã cập nhật tên hiển thị');
    } catch {
      onNotify?.('Không thể cập nhật tên lúc này', 'info');
    } finally {
      setSavingName(false);
    }
  };

  return (
    <div className="relative shrink-0" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        className="w-9 h-9 sm:w-10 sm:h-10 rounded-full overflow-hidden border border-[#dadce0] dark:border-[#3c4043] bg-[#01875f] text-white font-semibold text-sm flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Tài khoản ${displayName}`}
        title={displayName}
      >
        {photoURL && !avatarError ? (
          <img
            src={photoURL}
            alt={displayName}
            referrerPolicy="no-referrer"
            onError={() => setAvatarError(true)}
            className="w-full h-full object-cover"
          />
        ) : (
          <span>{initial}</span>
        )}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-72 rounded-2xl bg-white dark:bg-[#1e2023] border border-[#e8eaed] dark:border-[#32353b] shadow-xl overflow-hidden z-50 animate-scale-in"
        >
          <div className="px-4 py-4 border-b border-[#e8eaed] dark:border-[#2a2d32] flex items-start gap-3">
            <div className="w-11 h-11 rounded-full overflow-hidden bg-[#01875f] text-white font-semibold flex items-center justify-center shrink-0">
              {photoURL && !avatarError ? (
                <img
                  src={photoURL}
                  alt={displayName}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <span>{initial}</span>
              )}
            </div>
            <div className="min-w-0 flex-1">
              {isEditingName ? (
                <form onSubmit={handleSaveName} className="flex items-center gap-1.5">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    maxLength={80}
                    autoFocus
                    className="min-w-0 flex-1 h-8 px-2 rounded-lg bg-[#f8f9fa] dark:bg-[#2a2d32] border border-[#01875f] text-xs text-[#202124] dark:text-[#f1f3f4] focus:outline-none"
                    aria-label="Tên hiển thị mới"
                  />
                  <button
                    type="submit"
                    disabled={savingName || !draftName.trim()}
                    className="w-7 h-7 rounded-lg bg-[#01875f] text-white flex items-center justify-center shrink-0 disabled:opacity-50"
                    aria-label="Lưu tên hiển thị"
                  >
                    {savingName ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : (
                      <Check className="w-3.5 h-3.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingName(false)}
                    className="w-7 h-7 rounded-lg hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] text-[#5f6368] dark:text-[#9aa0a6] flex items-center justify-center shrink-0"
                    aria-label="Hủy sửa tên"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </form>
              ) : (
                <div className="flex items-center gap-1.5">
                  <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4] truncate">
                    {displayName}
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftName(displayName);
                      setIsEditingName(true);
                    }}
                    className="w-6 h-6 rounded-md text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#01875f] dark:hover:text-[#34d399] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] flex items-center justify-center shrink-0"
                    aria-label="Đổi tên hiển thị"
                    title="Đổi tên hiển thị"
                  >
                    <Pencil className="w-3 h-3" />
                  </button>
                </div>
              )}
              <div className="text-xs text-[#5f6368] dark:text-[#9aa0a6] truncate">{email}</div>
              <div className="mt-1 inline-flex items-center gap-1 text-[11px] font-medium">
                {user.emailVerified ? (
                  <>
                    <ShieldCheck className="w-3.5 h-3.5 text-[#01875f] dark:text-[#34d399]" />
                    <span className="text-[#01875f] dark:text-[#34d399]">Đã xác minh</span>
                  </>
                ) : (
                  <>
                    <MailWarning className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
                    <span className="text-amber-700 dark:text-amber-300">Chưa xác nhận email</span>
                  </>
                )}
              </div>
            </div>
          </div>

          {!user.emailVerified && (
            <div className="px-4 py-2.5 bg-amber-50 dark:bg-amber-950/30 border-b border-amber-200/70 dark:border-amber-900/50 flex items-center justify-between gap-2">
              <span className="text-[11px] text-amber-800 dark:text-amber-200">
                {resent ? 'Đã gửi lại email!' : 'Xác nhận email để đồng bộ.'}
              </span>
              {!resent && (
                <button
                  type="button"
                  onClick={async () => {
                    try {
                      await resendVerification();
                      setResent(true);
                      onNotify?.('Đã gửi lại liên kết xác nhận email');
                    } catch {
                      onNotify?.('Không thể gửi lại email lúc này', 'info');
                    }
                  }}
                  className="text-[11px] font-semibold text-amber-900 dark:text-amber-100 underline whitespace-nowrap"
                >
                  Gửi lại
                </button>
              )}
            </div>
          )}

          <div className="py-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={() => {
                setOpen(false);
                onFilterFavorites();
              }}
              className="w-full px-4 py-2.5 text-left text-sm text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#282b30] flex items-center justify-between gap-2"
            >
              <span className="inline-flex items-center gap-2.5">
                <Bookmark className="w-4 h-4 text-[#01875f] dark:text-[#34d399]" />
                <span>Ứng dụng đã lưu</span>
              </span>
              <span className="text-xs font-mono text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                {favoriteAppIds.length}
              </span>
            </button>

            {!isInstalled && (
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setOpen(false);
                  onOpenStoreInstall();
                }}
                className="w-full px-4 py-2.5 text-left text-sm text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#282b30] flex items-center gap-2.5"
              >
                <Download className="w-4 h-4 text-[#0284c7] dark:text-[#38bdf8]" />
                <span>Cài PhucStore lên màn hình</span>
              </button>
            )}
          </div>

          <div className="border-t border-[#e8eaed] dark:border-[#2a2d32] py-1.5">
            <button
              type="button"
              role="menuitem"
              onClick={async () => {
                setOpen(false);
                await logout();
                onNotify?.('Đã đăng xuất tài khoản', 'info');
              }}
              className="w-full px-4 py-2.5 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/30 flex items-center gap-2.5"
            >
              <LogOut className="w-4 h-4" />
              <span>Đăng xuất</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
