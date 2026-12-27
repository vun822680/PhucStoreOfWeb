import { Code2, Download, Globe, Mail, Monitor, Smartphone, User } from 'lucide-react';
import storeData from '../data/store.json';
import { StoreLogo } from './StoreLogo';

interface AboutStoreSectionProps {
  appCount: number;
  onOpenStoreInstall: () => void;
}

export function AboutStoreSection({ appCount, onOpenStoreInstall }: AboutStoreSectionProps) {
  const { version, exeUrl, exePortableUrl, apkUrl, sizeBreakdown } = storeData;

  return (
    <section
      id="about-phucstore"
      aria-labelledby="about-heading"
      className="mt-14 pt-10 border-t border-[#e8eaed] dark:border-[#2a2d32]"
    >
      <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-8 lg:gap-12">
        {/* Left: Introduction & Download Options */}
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

          {/* Direct Store Downloads: PWA, Windows (.exe thuần & Portable), Android (.apk) */}
          <div className="mt-6 space-y-3">
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onOpenStoreInstall}
                className="h-10 px-5 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap focus:outline-none focus-visible:ring-2 focus-visible:ring-[#01875f]"
              >
                <Globe className="w-4 h-4" aria-hidden="true" />
                <span>Tải về PhucStoreOfWeb (PWA)</span>
              </button>
              <span className="text-xs text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                Web / PWA {sizeBreakdown.web}
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              {/* Windows (.exe thuần & Portable) */}
              <div className="p-4 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32] bg-[#f8f9fa] dark:bg-[#1a1c1f]">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#24272c] border border-[#e8eaed] dark:border-[#3c4043] flex items-center justify-center shrink-0">
                    <Monitor className="w-4 h-4 text-[#0284c7] dark:text-[#38bdf8]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4]">
                      Windows (.exe)
                    </div>
                    <div className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                      Dự kiến {sizeBreakdown.pc}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  {exeUrl ? (
                    <a
                      href={exeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-2.5 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>.exe thuần</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="h-9 px-2.5 rounded-lg bg-[#e8eaed] dark:bg-[#2c3036] text-[#5f6368] dark:text-[#9aa0a6] text-xs font-medium inline-flex items-center justify-center cursor-not-allowed whitespace-nowrap"
                    >
                      .exe thuần (Sắp có)
                    </button>
                  )}

                  {exePortableUrl ? (
                    <a
                      href={exePortableUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="h-9 px-2.5 rounded-lg border border-[#01875f] dark:border-[#00a876] bg-white dark:bg-[#1a1c1f] hover:bg-[#e6f4ea] dark:hover:bg-[#0d3126]/60 text-[#01875f] dark:text-[#34d399] text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>.exe Portable</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="h-9 px-2.5 rounded-lg border border-[#dadce0] dark:border-[#3c4043] bg-transparent text-[#5f6368] dark:text-[#9aa0a6] text-xs font-medium inline-flex items-center justify-center cursor-not-allowed whitespace-nowrap"
                    >
                      Portable (Sắp có)
                    </button>
                  )}
                </div>
              </div>

              {/* Android (.apk) */}
              <div className="p-4 rounded-xl border border-[#e8eaed] dark:border-[#2a2d32] bg-[#f8f9fa] dark:bg-[#1a1c1f] flex flex-col justify-between">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-white dark:bg-[#24272c] border border-[#e8eaed] dark:border-[#3c4043] flex items-center justify-center shrink-0">
                    <Smartphone className="w-4 h-4 text-[#4f46e5] dark:text-[#a5b4fc]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[#202124] dark:text-[#f1f3f4]">
                      Android (.apk)
                    </div>
                    <div className="text-[11px] text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                      Dự kiến {sizeBreakdown.apk}
                    </div>
                  </div>
                </div>

                {apkUrl ? (
                  <a
                    href={apkUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full h-9 px-3 rounded-lg bg-[#01875f] hover:bg-[#01704f] dark:bg-[#00a876] dark:hover:bg-[#009166] text-white text-xs font-medium inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap"
                  >
                    <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                    <span>Tải bản Android (.apk)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="w-full h-9 px-3 rounded-lg bg-[#e8eaed] dark:bg-[#2c3036] text-[#5f6368] dark:text-[#9aa0a6] text-xs font-medium inline-flex items-center justify-center cursor-not-allowed whitespace-nowrap"
                  >
                    Android .apk (Sắp có)
                  </button>
                )}
              </div>
            </div>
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
                v{version}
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
