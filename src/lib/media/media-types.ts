export type MediaType = "image" | "video";

export type MediaFilter = "all" | MediaType;

export type MediaSourceKind = "mock" | "sanity";

export interface MediaItem {
  id: string;
  title: string;
  description?: string;
  type: MediaType;
  url: string;
  thumbnailUrl?: string;
  uploadedAt?: string;
  width?: number;
  height?: number;
  mimeType?: string;
}

export interface MediaStats {
  total: number;
  images: number;
  videos: number;
}

export interface MediaSourceConfig {
  kind: MediaSourceKind;
  badgeLabel: string;
  footerLabel: string;
}

export interface MediaFetchResult {
  items: MediaItem[];
  stats: MediaStats;
  source: MediaSourceConfig;
  error?: string;
}

export interface MediaProvider {
  readonly source: MediaSourceConfig;
  getMediaItems(): Promise<MediaItem[]>;
}
