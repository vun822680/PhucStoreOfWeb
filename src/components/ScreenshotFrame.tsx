import { useState } from 'react';
import {
  CheckCircle2,
  Code2,
  FileText,
  Folder,
  Globe,
  Moon,
  Search,
  Shield,
  Smartphone,
  Monitor,
  Tablet,
  Zap,
} from 'lucide-react';
import type { AppItem, AppScreenshot } from '../types/app';
import { AppIcon } from './AppIcon';

interface ScreenshotFrameProps {
  app: AppItem;
  screenshot: AppScreenshot;
  index: number;
  expanded?: boolean;
}

function MockupCanvas({ variant }: { variant: NonNullable<AppScreenshot['mockupVariant']> }) {
  switch (variant) {
    case 'workspace-tools':
      return (
        <div className="w-full h-full bg-[#f4f7f6] dark:bg-[#161b19] p-4 sm:p-5 flex flex-col justify-between text-[#202124] dark:text-[#f1f3f4]">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#5f6368] dark:text-[#9aa0a6]">
            <span>Danh mục 50+ công cụ</span>
            <span className="font-mono text-[#01875f] dark:text-[#34d399] tabular-nums">52 tools</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-3">
            {[
              { icon: FileText, title: 'Xử lý văn bản', desc: 'Định dạng, đếm từ, gộp dòng' },
              { icon: Zap, title: 'Chuyển đổi nhanh', desc: 'JSON, CSV, Markdown, Base64' },
              { icon: Globe, title: 'Tiện ích Web', desc: 'URL encoder, QR, màu sắc' },
              { icon: Shield, title: 'Bảo mật cục bộ', desc: 'Xử lý ngay trên trình duyệt' },
            ].map((item) => (
              <div
                key={item.title}
                className="p-2.5 rounded-lg bg-white dark:bg-[#1f2623] border border-[#e2e8e6] dark:border-[#2d3833]"
              >
                <item.icon className="w-4 h-4 text-[#01875f] dark:text-[#34d399] mb-1.5" />
                <div className="text-[11px] font-semibold leading-tight">{item.title}</div>
                <div className="text-[10px] text-[#5f6368] dark:text-[#9aa0a6] mt-0.5 truncate">
                  {item.desc}
                </div>
              </div>
            ))}
          </div>
          <div className="h-1.5 w-full rounded-full bg-[#e2e8e6] dark:bg-[#2d3833] overflow-hidden">
            <div className="h-full w-4/5 rounded-full bg-[#01875f] dark:bg-[#00a876]" />
          </div>
        </div>
      );

    case 'workspace-dark':
      return (
        <div className="w-full h-full bg-[#131715] p-4 sm:p-5 flex flex-col justify-between text-[#f1f3f4]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#6ee7b7]">
              <Moon className="w-3.5 h-3.5" />
              Chế độ tối ban đêm
            </span>
            <span className="text-[10px] text-[#9aa0a6]">Sáng / Tối đồng bộ</span>
          </div>
          <div className="grid grid-cols-12 gap-2.5 flex-1 my-3">
            <div className="col-span-4 rounded-lg bg-[#1d2421] p-2.5 flex flex-col gap-1.5">
              <div className="h-2.5 w-16 rounded bg-[#34d399]/60" />
              <div className="h-2 w-full rounded bg-white/10" />
              <div className="h-2 w-4/5 rounded bg-white/10" />
              <div className="h-2 w-3/4 rounded bg-white/10" />
              <div className="h-2 w-5/6 rounded bg-white/10" />
            </div>
            <div className="col-span-8 rounded-lg bg-[#1d2421] p-3 flex flex-col justify-between">
              <div className="space-y-1.5">
                <div className="h-2.5 w-2/3 rounded bg-white/20" />
                <div className="h-2 w-full rounded bg-white/10" />
                <div className="h-2 w-11/12 rounded bg-white/10" />
              </div>
              <div className="flex justify-end">
                <div className="h-5 px-2.5 rounded bg-[#00a876] text-[10px] font-medium text-white flex items-center">
                  Hoàn tất
                </div>
              </div>
            </div>
          </div>
          <div className="text-[10px] text-[#9aa0a6]">Tối ưu độ tương phản chuẩn WCAG AA</div>
        </div>
      );

    case 'hub-folders':
      return (
        <div className="w-full h-full bg-[#f0f7fb] dark:bg-[#13191e] p-4 sm:p-5 flex flex-col justify-between text-[#202124] dark:text-[#f1f3f4]">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#5f6368] dark:text-[#9aa0a6]">
            <span>Nhóm thư mục cá nhân</span>
            <span className="text-[#0284c7] dark:text-[#38bdf8]">4 nhóm</span>
          </div>
          <div className="grid grid-cols-2 gap-2.5 my-3">
            {[
              { name: 'Công việc', count: '12 lối tắt', color: 'text-[#0284c7]' },
              { name: 'Lập trình', count: '9 lối tắt', color: 'text-[#4f46e5]' },
              { name: 'Tiện ích', count: '15 lối tắt', color: 'text-[#01875f]' },
              { name: 'Đọc nhanh', count: '8 lối tắt', color: 'text-[#d97706]' },
            ].map((folder) => (
              <div
                key={folder.name}
                className="p-3 rounded-lg bg-white dark:bg-[#1c252d] border border-[#dce8f0] dark:border-[#2c3a46] flex items-center gap-2.5"
              >
                <Folder className={`w-5 h-5 shrink-0 ${folder.color}`} />
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold truncate">{folder.name}</div>
                  <div className="text-[10px] text-[#5f6368] dark:text-[#9aa0a6] tabular-nums">
                    {folder.count}
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#5f6368] dark:text-[#9aa0a6]">
            Sắp xếp gọn gàng thay cho hàng chục tab rời rạc
          </div>
        </div>
      );

    case 'hub-quick':
      return (
        <div className="w-full h-full bg-[#f8fafc] dark:bg-[#15181c] p-4 sm:p-5 flex flex-col justify-between text-[#202124] dark:text-[#f1f3f4]">
          <div className="h-8 px-3 rounded-full bg-white dark:bg-[#20242a] border border-[#e2e8f0] dark:border-[#323842] flex items-center gap-2 text-[11px] text-[#5f6368] dark:text-[#9aa0a6]">
            <Search className="w-3.5 h-3.5 text-[#0284c7]" />
            <span>Tìm nhanh lối tắt...</span>
          </div>
          <div className="space-y-2 my-3">
            {['Best Web Workspace', 'MyCodeLab Editor', 'Tank AI Code Arena'].map((label, idx) => (
              <div
                key={label}
                className="px-3 py-2 rounded-lg bg-white dark:bg-[#20242a] border border-[#e8edf2] dark:border-[#2f353f] flex items-center justify-between text-[11px]"
              >
                <span className="font-medium">{label}</span>
                <span className="font-mono text-[10px] text-[#0284c7] dark:text-[#38bdf8]">
                  Alt + {idx + 1}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#5f6368] dark:text-[#9aa0a6]">
            Phản hồi tức thời • Mở chỉ với một chạm
          </div>
        </div>
      );

    case 'tank-code':
      return (
        <div className="w-full h-full bg-[#14171c] p-4 sm:p-5 flex flex-col justify-between text-[#e8eaed] font-mono">
          <div className="flex items-center justify-between text-[10px] text-[#9aa0a6] font-sans">
            <span>Trình soạn chiến thuật AI</span>
            <span className="text-[#fbbf24]">tank_logic.js</span>
          </div>
          <div className="my-2.5 p-3 rounded-lg bg-[#1d2128] border border-[#2f3540] text-[10.5px] leading-relaxed overflow-hidden">
            <div>
              <span className="text-[#c084fc]">function</span>{' '}
              <span className="text-[#38bdf8]">onTick</span>(tank, enemy) {'{'}
            </div>
            <div className="pl-3">
              <span className="text-[#c084fc]">if</span> (enemy.distance &lt;{' '}
              <span className="text-[#fbbf24]">220</span>) {'{'}
            </div>
            <div className="pl-6 text-[#6ee7b7]">tank.aimAt(enemy.x, enemy.y);</div>
            <div className="pl-6 text-[#6ee7b7]">tank.fire(1.0);</div>
            <div className="pl-3">{'}'} <span className="text-[#c084fc]">else</span> {'{'}</div>
            <div className="pl-6 text-[#93c5fd]">tank.moveForward(60);</div>
            <div className="pl-3">{'}'}</div>
            <div>{'}'}</div>
          </div>
          <div className="flex items-center justify-between font-sans text-[10px] text-[#9aa0a6]">
            <span>Tự động nạp mã vào đấu trường</span>
            <span className="text-[#34d399]">Sẵn sàng chạy</span>
          </div>
        </div>
      );

    case 'tank-stats':
      return (
        <div className="w-full h-full bg-[#17191d] p-4 sm:p-5 flex flex-col justify-between text-[#f1f3f4]">
          <div className="flex items-center justify-between text-[11px] font-medium">
            <span>Phân tích sau trận đấu</span>
            <span className="text-[#fbbf24] tabular-nums">Round #04</span>
          </div>
          <div className="space-y-3 my-3">
            {[
              { label: 'Độ chính xác bắn', value: '78%', width: 'w-[78%]', color: 'bg-[#f59e0b]' },
              { label: 'Khả năng né đạn', value: '64%', width: 'w-[64%]', color: 'bg-[#10b981]' },
              { label: 'Kiểm soát vùng trung tâm', value: '86%', width: 'w-[86%]', color: 'bg-[#38bdf8]' },
            ].map((bar) => (
              <div key={bar.label}>
                <div className="flex justify-between text-[10.5px] mb-1">
                  <span className="text-[#cbd5e1]">{bar.label}</span>
                  <span className="font-mono tabular-nums text-white">{bar.value}</span>
                </div>
                <div className="h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${bar.width} ${bar.color}`} />
                </div>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#9aa0a6]">
            So sánh hiệu quả giữa các phiên bản chiến thuật
          </div>
        </div>
      );

    case 'codelab-analyze':
      return (
        <div className="w-full h-full bg-[#141522] p-4 sm:p-5 flex flex-col justify-between text-[#e8eaed]">
          <div className="flex items-center justify-between text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 text-[#a5b4fc]">
              <Code2 className="w-3.5 h-3.5" />
              Kiểm tra cấu trúc & lỗi
            </span>
            <span className="text-[#34d399] font-mono text-[10px]">0 lỗi</span>
          </div>
          <div className="space-y-2 my-3">
            {[
              { file: 'index.html', detail: '14 thẻ HTML hợp lệ' },
              { file: 'styles.css', detail: '8 quy tắc CSS đang áp dụng' },
              { file: 'app.js', detail: 'Cú pháp sạch, sẵn sàng chạy' },
            ].map((row) => (
              <div
                key={row.file}
                className="px-3 py-2 rounded-lg bg-[#1e2033] border border-[#2f324d] flex items-center justify-between text-[11px]"
              >
                <span className="font-mono text-[#c7d2fe]">{row.file}</span>
                <span className="inline-flex items-center gap-1 text-[10px] text-[#6ee7b7]">
                  <CheckCircle2 className="w-3 h-3" />
                  {row.detail}
                </span>
              </div>
            ))}
          </div>
          <div className="text-[10px] text-[#9aa0a6]">Phát hiện lỗi ngay khi đang soạn thảo</div>
        </div>
      );

    case 'codelab-preview':
      return (
        <div className="w-full h-full bg-[#f5f6fb] dark:bg-[#161724] p-4 sm:p-5 flex flex-col justify-between text-[#202124] dark:text-[#f1f3f4]">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-medium text-[#5f6368] dark:text-[#9aa0a6]">
              Kiểm thử đa màn hình
            </span>
            <div className="flex items-center gap-2 text-[#4f46e5] dark:text-[#a5b4fc]">
              <Monitor className="w-3.5 h-3.5" />
              <Tablet className="w-3.5 h-3.5" />
              <Smartphone className="w-3.5 h-3.5" />
            </div>
          </div>
          <div className="flex items-end justify-center gap-3 my-3 flex-1">
            <div className="w-28 h-20 rounded-md bg-white dark:bg-[#23253a] border border-[#d6daf0] dark:border-[#343754] p-2">
              <div className="h-2 w-12 rounded bg-[#4f46e5]/70 mb-1.5" />
              <div className="h-1.5 w-full rounded bg-slate-200 dark:bg-white/10 mb-1" />
              <div className="h-1.5 w-4/5 rounded bg-slate-200 dark:bg-white/10" />
            </div>
            <div className="w-16 h-20 rounded-md bg-white dark:bg-[#23253a] border border-[#d6daf0] dark:border-[#343754] p-1.5">
              <div className="h-1.5 w-8 rounded bg-[#4f46e5]/70 mb-1.5" />
              <div className="h-1.5 w-full rounded bg-slate-200 dark:bg-white/10 mb-1" />
              <div className="h-1.5 w-3/4 rounded bg-slate-200 dark:bg-white/10" />
            </div>
            <div className="w-10 h-20 rounded-md bg-white dark:bg-[#23253a] border border-[#d6daf0] dark:border-[#343754] p-1.5">
              <div className="h-1.5 w-5 rounded bg-[#4f46e5]/70 mb-1.5" />
              <div className="h-1 w-full rounded bg-slate-200 dark:bg-white/10 mb-1" />
              <div className="h-1 w-full rounded bg-slate-200 dark:bg-white/10" />
            </div>
          </div>
          <div className="text-[10px] text-[#5f6368] dark:text-[#9aa0a6]">
            Chuyển đổi tức thì giữa Desktop, Tablet và Mobile
          </div>
        </div>
      );
  }
}

export function ScreenshotFrame({ app, screenshot, index, expanded = false }: ScreenshotFrameProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <div className="w-full h-full flex flex-col">
      <div
        className={`relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#e8eaed] dark:border-[#2a2d32] bg-[#f1f3f4] dark:bg-[#1e2023] ${
          expanded ? 'shadow-2xl' : 'shadow-sm'
        }`}
      >
        {screenshot.image && !imgError ? (
          <img
            src={screenshot.image}
            alt={`${app.name} — ${screenshot.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : screenshot.mockupVariant ? (
          <MockupCanvas variant={screenshot.mockupVariant} />
        ) : (
          <div
            className="w-full h-full flex flex-col items-center justify-center gap-2 p-6"
            style={{
              background: `linear-gradient(135deg, ${app.accentColor}20, ${app.accentColor}06)`,
            }}
          >
            <AppIcon
              iconKey={app.iconKey}
              iconUrl={app.iconUrl}
              alt={`Icon ${app.name}`}
              size="lg"
            />
            <span className="text-sm font-medium text-[#202124] dark:text-[#f1f3f4]">
              {screenshot.title}
            </span>
          </div>
        )}

        <div className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-md bg-black/55 backdrop-blur-sm text-[11px] font-medium text-white tabular-nums">
          {index + 1}/3
        </div>
      </div>

      <div className="mt-2.5 px-0.5">
        <div className="text-[13px] font-semibold text-[#202124] dark:text-[#f1f3f4] truncate">
          {screenshot.title}
        </div>
        <p className="text-xs text-[#5f6368] dark:text-[#9aa0a6] mt-0.5 line-clamp-2 leading-relaxed">
          {screenshot.caption}
        </p>
      </div>
    </div>
  );
}
