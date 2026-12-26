import { Code2, Download, Globe, Mail, Monitor, Smartphone, User } from 'lucide-react';
import { StoreLogo } from './StoreLogo';

interface AboutStoreSectionProps {
  appCount: number;
  onOpenStoreInstall: () => void;
}

export function AboutStoreSection({ appCount, onOpenStoreInstall }: AboutStoreSectionProps) {
  return (
    <section
      id="about-phucstore"
      aria-labelledby="about-heading"
      className="mt-14 pt-10 border-t border-[#e8eaed] dark:border-[#2a2d32]"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-12">
        {/* Left: Introduction & Mission */}
        <div className="flex-1 max-w-2xl">
          <div className="mb-4">
            <StoreLogo size="lg" />
          </div>
          <h2
            id="about-heading"
            className="text-xl sm:text-[22px] font-semibold tracking-tight text-[#202124] dark:text-[#f1f3f4] mb-3"
          >
            Thông tin & Giới thiệu
          </h2>
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#3c4043] dark:text-[#d2d5da]">
            <strong>PhucStoreOfWeb</strong> là cổng hệ sinh thái tổng hợp các ứng dụng web độc lập
            nhỏ gọn, tốc độ cao — bao gồm bộ công cụ văn phòng, trung tâm quản lý lối tắt, môi
            trường lập trình và đấu trường trí tuệ nhân tạo. Mọi ứng dụng đều mở được ngay trên
            trình duyệt mà không cần cài đặt nặng máy, đồng thời sẵn sàng đóng gói thành PWA,
            Windows (.exe) và Android (.apk).
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onOpenStoreInstall}
              className="h-10 px-5 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
            >
              <Download className="w-4 h-4" aria-hidden="true" />
              <span>Tải về PhucStoreOfWeb (PWA)</span>
            </button>
          </div>

          {/* Supported platforms quiet strip */}
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-[13px] text-[#5f6368] dark:text-[#9aa0a6]">
            <span className="inline-flex items-center gap-1.5">
              <Globe className="w-4 h-4 text-[#01875f] dark:text-[#34d399]" aria-hidden="true" />
              Web / PWA tức thì
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Monitor className="w-4 h-4 text-[#0284c7] dark:text-[#38bdf8]" aria-hidden="true" />
              Windows (.exe)
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Smartphone className="w-4 h-4 text-[#4f46e5] dark:text-[#a5b4fc]" aria-hidden="true" />
              Android (.apk)
            </span>
          </div>
        </div>

        {/* Right: Author & Developer Details */}
        <div className="w-full lg:w-[380px] shrink-0 rounded-2xl bg-[#f8f9fa] dark:bg-[#1a1c1f] border border-[#e8eaed] dark:border-[#2a2d32] p-5 sm:p-6">
          <h3 className="text-[15px] font-semibold text-[#202124] dark:text-[#f1f3f4] mb-4">
            Tác giả & Nhà phát triển
          </h3>

          <dl className="space-y-3.5 text-sm">
            <div className="flex items-start gap-3">
              <User className="w-4 h-4 text-[#01875f] dark:text-[#34d399] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Tác giả</dt>
                <dd className="font-medium text-[#202124] dark:text-[#f1f3f4]">Phúc</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Code2 className="w-4 h-4 text-[#0284c7] dark:text-[#38bdf8] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Nhà phát triển</dt>
                <dd className="font-medium text-[#202124] dark:text-[#f1f3f4]">PhucStoreOfWeb</dd>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Mail className="w-4 h-4 text-[#4f46e5] dark:text-[#a5b4fc] mt-0.5 shrink-0" aria-hidden="true" />
              <div className="min-w-0">
                <dt className="text-xs text-[#5f6368] dark:text-[#9aa0a6]">Liên hệ góp ý</dt>
                <dd className="font-medium text-[#202124] dark:text-[#f1f3f4] break-all">
                  <a
                    href="mailto:vun822680@gmail.com"
                    className="hover:text-[#01875f] dark:hover:text-[#34d399] transition-colors"
                  >
                    vun822680@gmail.com
                  </a>
                </dd>
              </div>
            </div>
          </dl>

          <div className="mt-5 pt-4 border-t border-[#e8eaed] dark:border-[#2a2d32] grid grid-cols-2 gap-3 text-xs">
            <div>
              <div className="text-[#5f6368] dark:text-[#9aa0a6]">Phiên bản Store</div>
              <div className="font-mono font-medium text-[#202124] dark:text-[#f1f3f4] mt-0.5 tabular-nums">
                v1.0.0
              </div>
            </div>
            <div>
              <div className="text-[#5f6368] dark:text-[#9aa0a6]">Quy mô hệ sinh thái</div>
              <div className="font-medium text-[#202124] dark:text-[#f1f3f4] mt-0.5 tabular-nums">
                {appCount} ứng dụng
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
