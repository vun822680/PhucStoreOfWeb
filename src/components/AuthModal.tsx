import { useEffect, useRef, useState, type FormEvent } from 'react';
import { Eye, EyeOff, Info, Loader2, MailCheck, X } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { StoreLogo } from './StoreLogo';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'signup';
  onClose: () => void;
}

function mapSupabaseAuthError(err: unknown): string {
  const raw = err as { code?: string; message?: string };
  const code = (raw?.code ?? '').toLowerCase();
  const msg = (raw?.message ?? '').toLowerCase();

  if (code === 'supabase/not-configured') {
    return 'Chưa cấu hình biến môi trường VITE_SUPABASE_URL và VITE_SUPABASE_ANON_KEY cho dự án Supabase.';
  }
  if (msg.includes('invalid login credentials') || code === 'invalid_credentials') {
    return 'Email hoặc mật khẩu chưa chính xác.';
  }
  if (msg.includes('email not confirmed') || code === 'email_not_confirmed') {
    return 'Email của bạn chưa được xác nhận. Hãy mở hộp thư và nhấn liên kết xác nhận.';
  }
  if (msg.includes('user already registered') || code === 'user_already_exists') {
    return 'Email này đã được đăng ký tài khoản. Vui lòng chuyển sang tab Đăng nhập.';
  }
  if (msg.includes('password should be at least') || code === 'weak_password') {
    return 'Mật khẩu cần tối thiểu 6 ký tự.';
  }
  if (msg.includes('invalid email') || msg.includes('unable to validate email')) {
    return 'Định dạng email không hợp lệ.';
  }
  if (msg.includes('provider is not enabled') || msg.includes('unsupported provider')) {
    return 'Đăng nhập Google chưa được bật trong Supabase Dashboard (Authentication > Providers > Google).';
  }
  if (
    msg.includes('email rate limit') ||
    code === 'over_email_send_rate_limit'
  ) {
    return 'Supabase giới hạn số email xác nhận gửi mỗi giờ trên gói miễn phí. Hãy thử lại sau, hoặc tắt "Confirm email" trong Supabase → Authentication → Sign In / Providers → Email để đăng ký vào luôn.';
  }
  if (msg.includes('rate limit') || msg.includes('too many requests')) {
    return 'Bạn thao tác quá nhiều lần. Vui lòng đợi một lát rồi thử lại.';
  }
  if (msg.includes('failed to fetch') || msg.includes('network')) {
    return 'Lỗi kết nối mạng tới Supabase. Vui lòng kiểm tra Internet và địa chỉ VITE_SUPABASE_URL.';
  }

  return raw?.message
    ? `Không thể xác thực: ${raw.message}`
    : 'Không thể thực hiện xác thực lúc này. Vui lòng thử lại.';
}

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-[18px] h-[18px] shrink-0" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.27 14.29c-.25-.72-.38-1.49-.38-2.29s.14-1.57.38-2.29V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.98-3.09z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"
      />
    </svg>
  );
}

export function AuthModal({ isOpen, initialMode = 'login', onClose }: AuthModalProps) {
  const { isConfigured, googleEnabled, signInWithGoogle, signInWithEmail, signUpWithEmail } =
    useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>(initialMode);
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loadingGoogle, setLoadingGoogle] = useState(false);
  const [loadingSubmit, setLoadingSubmit] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [signupNotice, setSignupNotice] = useState(false);
  const backdropMouseDownRef = useRef(false);

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setError(null);
    setSignupNotice(false);
    setShowPassword(false);
    function handleEsc(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, initialMode, onClose]);

  if (!isOpen) return null;

  const isBusy = loadingGoogle || loadingSubmit;
  const isDisabled = isBusy || !isConfigured;

  const handleGoogle = async () => {
    setError(null);
    setLoadingGoogle(true);
    try {
      await signInWithGoogle();
    } catch (err) {
      setError(mapSupabaseAuthError(err));
      setLoadingGoogle(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (mode === 'signup') {
      const cleanName = displayName.trim();
      if (cleanName.length < 1 || cleanName.length > 80) {
        setError('Vui lòng nhập tên hiển thị từ 1 đến 80 ký tự.');
        return;
      }
      if (password.length < 6) {
        setError('Mật khẩu cần tối thiểu 6 ký tự.');
        return;
      }
      if (password !== confirmPassword) {
        setError('Mật khẩu xác nhận chưa trùng khớp.');
        return;
      }
    }

    setLoadingSubmit(true);
    try {
      if (mode === 'login') {
        await signInWithEmail(email, password);
        onClose();
      } else {
        const result = await signUpWithEmail(displayName.trim(), email, password);
        if (result.needsEmailVerification) {
          setSignupNotice(true);
        } else {
          onClose();
        }
      }
    } catch (err) {
      setError(mapSupabaseAuthError(err));
    } finally {
      setLoadingSubmit(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onMouseDown={(e) => {
        backdropMouseDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (backdropMouseDownRef.current && e.target === e.currentTarget) {
          onClose();
        }
        backdropMouseDownRef.current = false;
      }}
    >
      <div
        className="w-full sm:max-w-[420px] rounded-t-3xl sm:rounded-2xl bg-white dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] shadow-2xl overflow-hidden animate-scale-in max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:hidden pt-3 pb-1 flex justify-center">
          <div className="w-10 h-1 rounded-full bg-[#dadce0] dark:bg-[#3c4043]" />
        </div>

        <div className="px-6 py-4 flex items-center justify-between border-b border-[#e8eaed] dark:border-[#2a2d32]">
          <StoreLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32]"
            aria-label="Đóng hộp thoại tài khoản"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-6 py-5 overflow-y-auto">
          {signupNotice ? (
            <div className="py-4 text-center space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-[#e6f4ea] dark:bg-[#0d3126] text-[#01875f] dark:text-[#34d399] mx-auto flex items-center justify-center">
                <MailCheck className="w-6 h-6" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-[#202124] dark:text-[#f1f3f4]">
                  Chờ xác nhận email để đăng nhập
                </h2>
                <p className="mt-2 text-sm text-[#5f6368] dark:text-[#9aa0a6] leading-relaxed">
                  Tài khoản <strong>{email}</strong> đã được tạo. Hãy mở hộp thư (kể cả mục Spam) và
                  nhấn liên kết xác nhận — sau đó quay lại đăng nhập để góc trên chuyển sang tài
                  khoản của bạn.
                </p>
              </div>
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setSignupNotice(false);
                    setMode('login');
                    setError(null);
                  }}
                  className="w-full h-11 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium transition-colors"
                >
                  Đã xác nhận xong — Đăng nhập ngay
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full h-10 rounded-lg border border-[#dadce0] dark:border-[#3c4043] text-[#3c4043] dark:text-[#e8eaed] hover:bg-[#f1f3f4] dark:hover:bg-[#2a2d32] text-sm font-medium transition-colors"
                >
                  Để sau
                </button>
              </div>
            </div>
          ) : (
            <>
              <h2
                id="auth-modal-title"
                className="text-xl font-semibold text-[#202124] dark:text-[#f1f3f4] mb-1"
              >
                {mode === 'login' ? 'Đăng nhập tài khoản' : 'Tạo tài khoản mới'}
              </h2>
              <p className="text-xs sm:text-[13px] text-[#5f6368] dark:text-[#9aa0a6] mb-5">
                Đồng bộ ứng dụng yêu thích trong hệ sinh thái PhucStoreOfWeb.
              </p>

              {!isConfigured && (
                <div className="mb-4 p-3 rounded-xl bg-amber-50 dark:bg-amber-950/35 border border-amber-200 dark:border-amber-900/60 flex items-start gap-2.5 text-xs text-amber-800 dark:text-amber-200 leading-relaxed">
                  <Info className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>
                    Ứng dụng đã chuyển sang <strong>Supabase</strong>. Vui lòng thiết lập biến môi
                    trường <code>VITE_SUPABASE_URL</code> và <code>VITE_SUPABASE_ANON_KEY</code>{' '}
                    cùng chạy <code>supabase/schema.sql</code> để kích hoạt đăng nhập.
                  </span>
                </div>
              )}

              {/* Mode switch tabs */}
              <div className="grid grid-cols-2 p-1 rounded-xl bg-[#f1f3f4] dark:bg-[#24272c] gap-1 mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setMode('login');
                    setError(null);
                  }}
                  className={`h-9 rounded-lg text-[13px] font-medium transition-colors ${
                    mode === 'login'
                      ? 'bg-white dark:bg-[#1a1c1f] text-[#202124] dark:text-[#f1f3f4] shadow-sm'
                      : 'text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4]'
                  }`}
                >
                  Đăng nhập
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMode('signup');
                    setError(null);
                  }}
                  className={`h-9 rounded-lg text-[13px] font-medium transition-colors ${
                    mode === 'signup'
                      ? 'bg-white dark:bg-[#1a1c1f] text-[#202124] dark:text-[#f1f3f4] shadow-sm'
                      : 'text-[#5f6368] dark:text-[#9aa0a6] hover:text-[#202124] dark:hover:text-[#f1f3f4]'
                  }`}
                >
                  Tạo tài khoản
                </button>
              </div>

              {googleEnabled && (
                <>
                  {/* Google Sign-in Button */}
                  <button
                    type="button"
                    onClick={handleGoogle}
                    disabled={isDisabled}
                    className="w-full h-11 px-4 rounded-lg border border-[#dadce0] dark:border-[#3c4043] bg-white dark:bg-[#202327] hover:bg-[#f8f9fa] dark:hover:bg-[#282c32] text-[#202124] dark:text-[#f1f3f4] text-sm font-medium inline-flex items-center justify-center gap-2.5 transition-colors disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
                  >
                    {loadingGoogle ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <GoogleIcon />
                    )}
                    <span>
                      {mode === 'login' ? 'Đăng nhập với Google' : 'Đăng ký nhanh với Google'}
                    </span>
                  </button>

                  {/* Divider */}
                  <div className="my-5 flex items-center gap-3 text-xs text-[#5f6368] dark:text-[#9aa0a6]">
                    <span className="h-px flex-1 bg-[#e8eaed] dark:bg-[#2a2d32]" />
                    <span>hoặc bằng Email</span>
                    <span className="h-px flex-1 bg-[#e8eaed] dark:bg-[#2a2d32]" />
                  </div>
                </>
              )}

              {error && (
                <div
                  role="alert"
                  className="mb-4 p-3 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900/60 text-xs text-red-700 dark:text-red-300 leading-relaxed"
                >
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="auth-name"
                      className="block text-xs font-medium text-[#3c4043] dark:text-[#d2d5da] mb-1.5"
                    >
                      Tên hiển thị
                    </label>
                    <input
                      id="auth-name"
                      type="text"
                      required
                      maxLength={80}
                      disabled={isDisabled}
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="Ví dụ: Nguyễn Văn A"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#f8f9fa] dark:bg-[#202327] border border-[#dadce0] dark:border-[#3c4043] text-sm text-[#202124] dark:text-[#f1f3f4] focus:border-[#01875f] dark:focus:border-[#00a876] focus:outline-none transition-colors disabled:opacity-60"
                    />
                  </div>
                )}

                <div>
                  <label
                    htmlFor="auth-email"
                    className="block text-xs font-medium text-[#3c4043] dark:text-[#d2d5da] mb-1.5"
                  >
                    Email
                  </label>
                  <input
                    id="auth-email"
                    type="email"
                    required
                    maxLength={160}
                    autoComplete="email"
                    disabled={isDisabled}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="ban@example.com"
                    className="w-full h-11 px-3.5 rounded-lg bg-[#f8f9fa] dark:bg-[#202327] border border-[#dadce0] dark:border-[#3c4043] text-sm text-[#202124] dark:text-[#f1f3f4] focus:border-[#01875f] dark:focus:border-[#00a876] focus:outline-none transition-colors disabled:opacity-60"
                  />
                </div>

                <div>
                  <label
                    htmlFor="auth-password"
                    className="block text-xs font-medium text-[#3c4043] dark:text-[#d2d5da] mb-1.5"
                  >
                    Mật khẩu
                  </label>
                  <div className="relative">
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                      disabled={isDisabled}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Tối thiểu 6 ký tự"
                      className="w-full h-11 pl-3.5 pr-11 rounded-lg bg-[#f8f9fa] dark:bg-[#202327] border border-[#dadce0] dark:border-[#3c4043] text-sm text-[#202124] dark:text-[#f1f3f4] focus:border-[#01875f] dark:focus:border-[#00a876] focus:outline-none transition-colors disabled:opacity-60"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      className="w-9 h-9 rounded-lg absolute right-1 top-1 flex items-center justify-center text-[#5f6368] dark:text-[#9aa0a6] hover:bg-black/5 dark:hover:bg-white/10"
                      aria-label={showPassword ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {mode === 'signup' && (
                  <div>
                    <label
                      htmlFor="auth-confirm-password"
                      className="block text-xs font-medium text-[#3c4043] dark:text-[#d2d5da] mb-1.5"
                    >
                      Xác nhận mật khẩu
                    </label>
                    <input
                      id="auth-confirm-password"
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={6}
                      autoComplete="new-password"
                      disabled={isDisabled}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Nhập lại mật khẩu"
                      className="w-full h-11 px-3.5 rounded-lg bg-[#f8f9fa] dark:bg-[#202327] border border-[#dadce0] dark:border-[#3c4043] text-sm text-[#202124] dark:text-[#f1f3f4] focus:border-[#01875f] dark:focus:border-[#00a876] focus:outline-none transition-colors disabled:opacity-60"
                    />
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isDisabled}
                  className="w-full h-11 mt-1 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors disabled:opacity-60 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
                >
                  {loadingSubmit && <Loader2 className="w-4 h-4 animate-spin" />}
                  <span>{mode === 'login' ? 'Đăng nhập' : 'Tạo tài khoản'}</span>
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
