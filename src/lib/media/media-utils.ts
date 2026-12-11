import type { MediaItem, MediaStats } from "./media-types";

const utcDateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "UTC",
});

export function formatMediaDate(isoDate?: string): string | null {
  if (!isoDate) {
    return null;
  }

  const parsed = Date.parse(isoDate);
  if (Number.isNaN(parsed)) {
    return null;
  }

  return utcDateFormatter.format(new Date(parsed));
}

export function formatMediaDimensions(
  width?: number,
  height?: number
): string | null {
  if (
    typeof width === "number" &&
    typeof height === "number" &&
    width > 0 &&
    height > 0
  ) {
    return `${width} × ${height}`;
  }
  return null;
}

export function getMediaAspectRatio(item: MediaItem): string {
  if (
    typeof item.width === "number" &&
    typeof item.height === "number" &&
    item.width > 0 &&
    item.height > 0
  ) {
    return `${item.width} / ${item.height}`;
  }

  return item.type === "video" ? "16 / 9" : "4 / 3";
}

function isValidUrl(value: unknown): value is string {
  if (typeof value !== "string") {
    return false;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return false;
  }

  if (trimmed.startsWith("/")) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

function toPositiveDimension(value: unknown): number | undefined {
  if (typeof value !== "number" || !Number.isFinite(value) || value <= 0) {
    return undefined;
  }
  return Math.round(value);
}

function toValidIsoDate(value: unknown): string | undefined {
  if (typeof value !== "string" || !value.trim()) {
    return undefined;
  }
  const timestamp = Date.parse(value);
  if (Number.isNaN(timestamp)) {
    return undefined;
  }
  return new Date(timestamp).toISOString();
}

/**
 * Validates and normalizes incoming media entries so malformed or partial
 * CMS records never crash the gallery UI.
 */
export function normalizeMediaItems(rawItems: unknown): MediaItem[] {
  if (!Array.isArray(rawItems)) {
    return [];
  }

  const normalized: MediaItem[] = [];

  for (let index = 0; index < rawItems.length; index += 1) {
    const entry = rawItems[index];
    if (!entry || typeof entry !== "object") {
      continue;
    }

    const record = entry as Record<string, unknown>;
    const type = record.type;
    if (type !== "image" && type !== "video") {
      continue;
    }

    const id =
      typeof record.id === "string" && record.id.trim()
        ? record.id.trim()
        : `media-item-${index + 1}`;

    const title =
      typeof record.title === "string" && record.title.trim()
        ? record.title.trim()
        : "Untitled Media";

    const description =
      typeof record.description === "string" && record.description.trim()
        ? record.description.trim()
        : undefined;

    const url = isValidUrl(record.url) ? record.url.trim() : "";
    const thumbnailUrl = isValidUrl(record.thumbnailUrl)
      ? record.thumbnailUrl.trim()
      : undefined;

    const width = toPositiveDimension(record.width);
    const height = toPositiveDimension(record.height);
    const uploadedAt = toValidIsoDate(record.uploadedAt);

    const mimeType =
      typeof record.mimeType === "string" && record.mimeType.trim()
        ? record.mimeType.trim()
        : undefined;

    normalized.push({
      id,
      title,
      description,
      type,
      url,
      thumbnailUrl,
      uploadedAt,
      width,
      height,
      mimeType,
    });
  }

  return normalized;
}

export function calculateMediaStats(items: MediaItem[]): MediaStats {
  let images = 0;
  let videos = 0;

  for (const item of items) {
    if (item.type === "image") {
      images += 1;
    } else if (item.type === "video") {
      videos += 1;
    }
  }

  return {
    total: items.length,
    images,
    videos,
  };
}
