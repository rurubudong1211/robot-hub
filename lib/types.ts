export type Locale = "en" | "zh";

export type LocalizedItem = {
  en: string;
  zh: string;
};

export type Category = {
  id: string;
  slug: string;
  nameEn: string;
  nameZh: string;
};

export type RobotSpec = {
  labelEn: string;
  labelZh: string;
  valueEn: string;
  valueZh: string;
};

export type Robot = {
  id: string;
  slug: string;
  brand: string;
  model: string;
  categoryId: string;
  nameEn: string;
  nameZh: string;
  summaryEn: string;
  summaryZh: string;
  descriptionEn: string;
  descriptionZh: string;
  capabilities: LocalizedItem[];
  useCases: LocalizedItem[];
  industries: LocalizedItem[];
  specs: RobotSpec[];
  mainImageUrl: string;
  galleryUrls: string[];
  manufacturerUrl?: string;
  status: "draft" | "published";
  featured: boolean;
  featuredOrder: number;
  publishedAt: string | null;
};

export type InquiryStatus = "new" | "contacting" | "qualified" | "won" | "lost";
