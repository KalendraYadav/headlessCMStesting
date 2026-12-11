import { getSanityClient } from "@/sanity/lib/client";
import { urlForImage } from "@/sanity/lib/image";
import { MEDIA_ITEMS_QUERY } from "@/sanity/lib/queries";
import type {
  MediaItem,
  MediaProvider,
  MediaSourceConfig,
  MediaType,
} from "./media-types";
import { normalizeMediaItems } from "./media-utils";

interface SanityImageCrop {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

interface SanityMediaDocument {
  _id?: string;
  _createdAt?: string;
  title?: string;
  description?: string | null;
  mediaType?: string | null;
  uploadedAt?: string | null;
  image?: {
    asset?: {
      _id?: string;
      url?: string | null;
      mimeType?: string | null;
      metadata?: {
        dimensions?: {
          width?: number;
          height?: number;
          aspectRatio?: number;
        } | null;
      } | null;
    } | null;
    hotspot?: {
      x?: number;
      y?: number;
      height?: number;
      width?: number;
    } | null;
    crop?: SanityImageCrop | null;
  } | null;
  video?: {
    asset?: {
      _id?: string;
      url?: string | null;
      mimeType?: string | null;
      originalFilename?: string | null;
      size?: number | null;
    } | null;
  } | null;
}

function getCroppedDimensions(
  width?: number,
  height?: number,
  crop?: SanityImageCrop | null
): { width?: number; height?: number } {
  if (
    typeof width !== "number" ||
    typeof height !== "number" ||
    width <= 0 ||
    height <= 0
  ) {
    return { width: undefined, height: undefined };
  }

  if (!crop) {
    return { width, height };
  }

  const left = typeof crop.left === "number" ? crop.left : 0;
  const right = typeof crop.right === "number" ? crop.right : 0;
  const top = typeof crop.top === "number" ? crop.top : 0;
  const bottom = typeof crop.bottom === "number" ? crop.bottom : 0;

  const widthFactor = Math.max(0.05, 1 - left - right);
  const heightFactor = Math.max(0.05, 1 - top - bottom);

  return {
    width: Math.round(width * widthFactor),
    height: Math.round(height * heightFactor),
  };
}

function mapSanityDocumentToMediaItem(
  doc: SanityMediaDocument
): Partial<MediaItem> | null {
  if (!doc || typeof doc !== "object") {
    return null;
  }

  const mediaType: MediaType | null =
    doc.mediaType === "image"
      ? "image"
      : doc.mediaType === "video"
        ? "video"
        : null;

  if (!mediaType) {
    return null;
  }

  const base = {
    id: doc._id,
    title: doc.title,
    description: doc.description ?? undefined,
    type: mediaType,
    uploadedAt: doc.uploadedAt || doc._createdAt,
  };

  if (mediaType === "image") {
    const asset = doc.image?.asset;
    if (!asset || (!asset._id && !asset.url)) {
      return {
        ...base,
        url: "",
      };
    }

    let fullUrl = asset.url ?? "";
    let thumbnailUrl = asset.url ?? undefined;

    try {
      fullUrl = urlForImage(doc.image!)
        .width(2000)
        .fit("max")
        .auto("format")
        .quality(90)
        .url();

      thumbnailUrl = urlForImage(doc.image!)
        .width(800)
        .fit("max")
        .auto("format")
        .quality(80)
        .url();
    } catch {
      // Fall back to direct asset URL if image URL builder cannot serialize a partial asset.
    }

    const rawDimensions = asset.metadata?.dimensions;
    const { width, height } = getCroppedDimensions(
      rawDimensions?.width,
      rawDimensions?.height,
      doc.image?.crop
    );

    return {
      ...base,
      url: fullUrl,
      thumbnailUrl,
      width,
      height,
      mimeType: asset.mimeType ?? undefined,
    };
  }

  const videoAsset = doc.video?.asset;
  return {
    ...base,
    url: videoAsset?.url ?? "",
    mimeType: videoAsset?.mimeType ?? undefined,
  };
}

export function createSanityMediaProvider(
  source: MediaSourceConfig
): MediaProvider {
  return {
    source,
    async getMediaItems(): Promise<MediaItem[]> {
      const client = getSanityClient();
      const documents = await client.fetch<SanityMediaDocument[]>(
        MEDIA_ITEMS_QUERY,
        {},
        { cache: "no-store" }
      );

      if (!Array.isArray(documents)) {
        return [];
      }

      const mapped = documents
        .map(mapSanityDocumentToMediaItem)
        .filter((item): item is Partial<MediaItem> => item !== null);

      return normalizeMediaItems(mapped);
    },
  };
}
