interface StoreLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showWordmark?: boolean;
  className?: string;
}

const iconSizeMap = {
  sm: 'w-7 h-7',
  md: 'w-9 h-9',
  lg: 'w-12 h-12',
};

const textSizeMap = {
  sm: 'text-[15px]',
  md: 'text-[18px]',
  lg: 'text-2xl',
};

export function StoreLogo({
  size = 'md',
  showWordmark = true,
  className = '',
}: StoreLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 shrink-0 ${className}`}>
      <span
        className={`${iconSizeMap[size]} shrink-0 inline-flex items-center justify-center rounded-[26%] shadow-sm`}
        aria-hidden="true"
      >
        <svg viewBox="0 0 48 48" className="w-full h-full">
          <defs>
            <linearGradient id="phuc-store-bg" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#059669" />
              <stop offset="52%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#4F46E5" />
            </linearGradient>
            <linearGradient id="phuc-store-facet" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#E0F2FE" stopOpacity="0.9" />
            </linearGradient>
            <linearGradient id="phuc-store-accent" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6EE7B7" />
              <stop offset="100%" stopColor="#34D399" />
            </linearGradient>
          </defs>
          {/* Rounded squircle emblem */}
          <rect x="0" y="0" width="48" height="48" rx="13" fill="url(#phuc-store-bg)" />
          {/* Subtle top specular highlight */}
          <rect
            x="1.5"
            y="1.5"
            width="45"
            height="45"
            rx="11.5"
            fill="none"
            stroke="#FFFFFF"
            strokeOpacity="0.22"
            strokeWidth="1.2"
          />
          {/* Stylized geometric 'P' + App Play Prism */}
          <path
            d="M14 12.5C14 11.4 14.9 10.5 16 10.5H26.5C32.3 10.5 36.5 14.1 36.5 19.6C36.5 25.1 32.3 28.7 26.5 28.7H21.2V36C21.2 37.1 20.3 38 19.2 38H16C14.9 38 14 37.1 14 36V12.5Z"
            fill="url(#phuc-store-facet)"
          />
          {/* Inner triangular play / store portal cutout */}
          <path
            d="M21.2 16.4H26C28.4 16.4 29.8 17.6 29.8 19.6C29.8 21.6 28.4 22.8 26 22.8H21.2V16.4Z"
            fill="#0284C7"
          />
          {/* Bright emerald spark node on bottom-right symbolizing Web Ecosystem */}
          <path
            d="M28.5 31.8L35 28.2L35 35.4L28.5 31.8Z"
            fill="url(#phuc-store-accent)"
            transform="rotate(180 31.75 31.8)"
          />
        </svg>
      </span>

      {showWordmark && (
        <span
          className={`${textSizeMap[size]} font-bold tracking-tight whitespace-nowrap text-[#202124] dark:text-[#f1f3f4]`}
        >
          Phuc<span className="text-[#01875f] dark:text-[#34d399]">Store</span>
          <span className="font-medium text-[#5f6368] dark:text-[#9aa0a6]">OfWeb</span>
        </span>
      )}
    </span>
  );
}
