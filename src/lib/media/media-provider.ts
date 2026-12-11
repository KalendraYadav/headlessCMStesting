import { MOCK_MEDIA_ITEMS } from "./mock-media";
import { createSanityMediaProvider } from "./sanity-provider";
import type {
  MediaFetchResult,
  MediaItem,
  MediaProvider,
  MediaSourceConfig,
  MediaSourceKind,
} from "./media-types";
import { calculateMediaStats, normalizeMediaItems } from "./media-utils";

const SOURCE_CONFIGS: Record<MediaSourceKind, MediaSourceConfig> = {
  mock: {
    kind: "mock",
    badgeLabel: "Source: Mock Data",
    footerLabel: "Previewing Mock Data · Prepared for Sanity CMS",
  },
  sanity: {
    kind: "sanity",
    badgeLabel: "Source: Sanity CMS",
    footerLabel: "Powered by Sanity CMS",
  },
};

/**
 * Centralized switch between Sanity CMS and local mock data.
 * Change DEFAULT_MEDIA_SOURCE to "mock" (or set NEXT_PUBLIC_MEDIA_SOURCE=mock)
 * to fall back to mock data without touching UI components.
 */
const DEFAULT_MEDIA_SOURCE: MediaSourceKind = "sanity";

function resolveActiveSourceKind(): MediaSourceKind {
  const override = process.env.NEXT_PUBLIC_MEDIA_SOURCE;
  if (override === "mock" || override === "sanity") {
    return override;
  }
  return DEFAULT_MEDIA_SOURCE;
}

const mockMediaProvider: MediaProvider = {
  source: SOURCE_CONFIGS.mock,
  async getMediaItems(): Promise<MediaItem[]> {
    return normalizeMediaItems(MOCK_MEDIA_ITEMS);
  },
};

const sanityMediaProvider: MediaProvider = createSanityMediaProvider(
  SOURCE_CONFIGS.sanity
);

function getActiveProvider(): MediaProvider {
  return resolveActiveSourceKind() === "mock"
    ? mockMediaProvider
    : sanityMediaProvider;
}

export function getMediaSourceConfig(): MediaSourceConfig {
  return getActiveProvider().source;
}

export async function getMediaCollection(): Promise<MediaFetchResult> {
  const provider = getActiveProvider();

  try {
    const items = await provider.getMediaItems();
    return {
      items,
      stats: calculateMediaStats(items),
      source: provider.source,
    };
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "Unable to retrieve media items right now.";

    return {
      items: [],
      stats: { total: 0, images: 0, videos: 0 },
      source: provider.source,
      error: message,
    };
  }
}
