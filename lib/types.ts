export interface User {
  id: string;
  username: string;
  email: string;
  avatar?: string;
  role: "user" | "admin";
  createdAt: string;
  uploadsCount: number;
}

export interface Logo {
  id: string;
  title: string;
  description: string;
  category: string;
  brand: string;
  fileType: "svg" | "png" | "jpg";
  fileSize: string;
  imageUrl: string;
  uploadedBy: User;
  uploadedAt: string;
  downloads: number;
  tags: string[];
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  count: number;
  icon?: string;
}

export interface FilterState {
  search: string;
  categories: string[];
  brands: string[];
  fileTypes: string[];
  sortBy: "newest" | "popular" | "downloads";
}

export interface AdminStats {
  totalUsers: number;
  totalLogos: number;
  totalDownloads: number;
  pendingReports: number;
}

export interface DownloadTrend {
  date: string;
  downloads: number;
}

export type ViewType = 
  | "home" 
  | "logo-detail" 
  | "profile" 
  | "admin" 
  | "user-profile"
  | "help"
  | "terms"
  | "privacy"
  | "contact";
