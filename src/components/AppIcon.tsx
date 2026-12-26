import { useEffect, useState } from 'react';
import type { AppIconKey } from '../types/app';

interface AppIconProps {
  iconKey: AppIconKey;
  iconUrl?: string;
  alt?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}

const sizeClasses: Record<NonNullable<AppIconProps['size']>, string> = {
  sm: 'w-11 h-11 rounded-xl',
  md: 'w-14 h-14 rounded-[14px]',
  lg: 'w-[72px] h-[72px] rounded-[18px]',
  xl: 'w-20 h-20 sm:w-24 sm:h-24 rounded-[22px]',
};

export function AppIcon({ iconKey, iconUrl, alt = '', size = 'md', className = '' }: AppIconProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [iconUrl]);

  const baseClass = `${sizeClasses[size]} shrink-0 overflow-hidden shadow-sm ${className}`;

  if (iconUrl && !imgError) {
    return (
      <div
        className={`${baseClass} bg-white dark:bg-[#1e2023] ring-1 ring-black/6 dark:ring-white/10`}
      >
        <img
          src={iconUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const fallbackClass = `${baseClass} ring-1 ring-black/5 dark:ring-white/10`;

  if (iconKey === 'workspace') {
    return (
      <div className={fallbackClass} aria-hidden="true">
        <svg viewBox="0 0 96 96" className="w-full h-full">
          <defs>
            <linearGradient id="bg-workspace" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#01875F" />
              <stop offset="100%" stopColor="#0B5F47" />
            </linearGradient>
          </defs>
          <rect width="96" height="96" fill="url(#bg-workspace)" />
          <rect x="20" y="20" width="24" height="24" rx="6" fill="#FFFFFF" />
          <rect x="52" y="20" width="24" height="24" rx="6" fill="#A7F3D0" />
          <rect x="20" y="52" width="24" height="24" rx="6" fill="#A7F3D0" fillOpacity="0.88" />
          <rect x="52" y="52" width="24" height="24" rx="6" fill="#FFFFFF" />
          <path
            d="M59 64l4 4 8-9"
            fill="none"
            stroke="#01875F"
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <line x1="27" y1="30" x2="37" y2="30" stroke="#01875F" strokeWidth="3" strokeLinecap="round" />
          <line x1="27" y1="36" x2="33" y2="36" stroke="#01875F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (iconKey === 'hub') {
    return (
      <div className={fallbackClass} aria-hidden="true">
        <svg viewBox="0 0 96 96" className="w-full h-full">
          <defs>
            <linearGradient id="bg-hub" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0284C7" />
              <stop offset="100%" stopColor="#0369A1" />
            </linearGradient>
          </defs>
          <rect width="96" height="96" fill="url(#bg-hub)" />
          <line x1="48" y1="48" x2="27" y2="29" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" />
          <line x1="48" y1="48" x2="69" y2="29" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" />
          <line x1="48" y1="48" x2="27" y2="67" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" />
          <line x1="48" y1="48" x2="69" y2="67" stroke="#BAE6FD" strokeWidth="4" strokeLinecap="round" />
          <circle cx="27" cy="29" r="8" fill="#E0F2FE" />
          <circle cx="69" cy="29" r="8" fill="#FFFFFF" />
          <circle cx="27" cy="67" r="8" fill="#FFFFFF" />
          <circle cx="69" cy="67" r="8" fill="#E0F2FE" />
          <circle cx="48" cy="48" r="12" fill="#FFFFFF" />
          <circle cx="48" cy="48" r="5" fill="#0284C7" />
        </svg>
      </div>
    );
  }

  if (iconKey === 'tank') {
    return (
      <div className={fallbackClass} aria-hidden="true">
        <svg viewBox="0 0 96 96" className="w-full h-full">
          <defs>
            <linearGradient id="bg-tank" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#26292E" />
              <stop offset="100%" stopColor="#141619" />
            </linearGradient>
          </defs>
          <rect width="96" height="96" fill="url(#bg-tank)" />
          <path d="M16 32h64M16 64h64M32 16v64M64 16v64" stroke="#FFFFFF" strokeOpacity="0.08" strokeWidth="1.5" />
          <rect x="24" y="29" width="40" height="10" rx="4" fill="#F59E0B" />
          <rect x="24" y="57" width="40" height="10" rx="4" fill="#F59E0B" />
          <rect x="29" y="34" width="30" height="28" rx="6" fill="#FBBF24" />
          <circle cx="44" cy="48" r="9.5" fill="#1F2937" stroke="#FEF3C7" strokeWidth="2.5" />
          <rect x="51" y="45" width="24" height="6" rx="3" fill="#FEF3C7" />
          <circle cx="77" cy="48" r="3" fill="#10B981" />
        </svg>
      </div>
    );
  }

  return (
    <div className={fallbackClass} aria-hidden="true">
      <svg viewBox="0 0 96 96" className="w-full h-full">
        <defs>
          <linearGradient id="bg-codelab" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4F46E5" />
            <stop offset="100%" stopColor="#312E81" />
          </linearGradient>
        </defs>
        <rect width="96" height="96" fill="url(#bg-codelab)" />
        <rect x="17" y="21" width="62" height="54" rx="10" fill="#1E1B4B" fillOpacity="0.55" stroke="#C7D2FE" strokeOpacity="0.35" strokeWidth="1.5" />
        <path
          d="M39 39L28 48l11 9"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M57 39l11 9-11 9"
          fill="none"
          stroke="#A5B4FC"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line x1="51" y1="35" x2="45" y2="61" stroke="#34D399" strokeWidth="4" strokeLinecap="round" />
      </svg>
    </div>
  );
}
