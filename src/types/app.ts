export type AppCategory =
  | 'Tất cả'
  | 'Công cụ đa năng'
  | 'Tiện ích cá nhân'
  | 'Lập trình'
  | 'Game & AI';

export type AppIconKey = 'workspace' | 'hub' | 'tank' | 'codelab';

export interface AppScreenshot {
  id: string;
  title: string;
  caption: string;
  image?: string;
  mockupVariant?:
    | 'workspace-tools'
    | 'workspace-dark'
    | 'hub-folders'
    | 'hub-quick'
    | 'tank-code'
    | 'tank-stats'
    | 'codelab-analyze'
    | 'codelab-preview';
}

export interface AppSizeBreakdown {
  web: string;
  pc: string;
  apk: string;
}

export interface AppItem {
  id: string;
  name: string;
  author: string;
  developer: string;
  category: Exclude<AppCategory, 'Tất cả'>;
  version: string;
  updatedAt: string;
  sizeSummary: string;
  sizeBreakdown: AppSizeBreakdown;
  platforms: string[];
  webUrl: string;
  exeUrl: string;
  exePortableUrl?: string;
  apkUrl: string;
  iconUrl?: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  whatsNew: string[];
  iconKey: AppIconKey;
  accentColor: string;
  heroImage: string;
  featured: boolean;
  screenshots: AppScreenshot[];
}
