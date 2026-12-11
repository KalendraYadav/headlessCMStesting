"use client";

import { useState } from "react";
import Image from "next/image";
import { Film, ImageIcon, ImageOff, Play, VideoOff } from "lucide-react";
import type { MediaItem } from "@/lib/media/media-types";
import {
  formatMediaDate,
  getMediaAspectRatio,
} from "@/lib/media/media-utils";

interface MediaCardProps {
  item: MediaItem;
  preload?: boolean;
  onSelect: (item: MediaItem) => void;
}

export function MediaCard({ item, preload = false, onSelect }: MediaCardProps) {
  const [thumbnailFailed, setThumbnailFailed] = useState(false);

  const isVideo = item.type === "video";
  const hasPrimaryUrl = Boolean(item.url);
  const hasDimensions =
    typeof item.width === "number" &&
    typeof item.height === "number" &&
    item.width > 0 &&
    item.height > 0;

  const thumbnailSrc = isVideo
    ? item.thumbnailUrl
    : item.thumbnailUrl || item.url;
  const formattedDate = formatMediaDate(item.uploadedAt);
  const aspectRatio = getMediaAspectRatio(item);

  return (
    <article className="mb-6 break-inside-avoid">
      <button
        type="button"
        onClick={() => onSelect(item)}
        className="group block w-full overflow-hidden rounded-2xl border border-zinc-200/80 bg-white text-left transition-all duration-200 hover:border-zinc-300 hover:shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        aria-label={`Open preview for ${item.title}`}
      >
        {/* Media Frame */}
        <div
          className="relative w-full overflow-hidden bg-zinc-100"
          style={{ aspectRatio }}
        >
          {!hasPrimaryUrl ? (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-zinc-500">
              {isVideo ? (
                <VideoOff className="h-6 w-6 text-zinc-400" aria-hidden="true" />
              ) : (
                <ImageOff className="h-6 w-6 text-zinc-400" aria-hidden="true" />
              )}
              <span className="text-xs font-medium">Media URL unavailable</span>
            </div>
          ) : isVideo ? (
            <>
              {thumbnailSrc && !thumbnailFailed ? (
                <Image
                  src={thumbnailSrc}
                  alt={item.title}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                  preload={preload}
                  className={`${
                    hasDimensions ? "object-cover" : "object-contain"
                  } transition-transform duration-300 ease-out group-hover:scale-[1.02]`}
                  onError={() => setThumbnailFailed(true)}
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-zinc-100 px-4 text-center text-zinc-500">
                  <Film className="h-6 w-6 text-zinc-400" aria-hidden="true" />
                  <span className="text-xs font-medium">Video Preview</span>
                </div>
              )}

              {/* Play indicator overlay for video items */}
              <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/10 transition-colors duration-200 group-hover:bg-black/20">
                <span className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-zinc-900/75 text-white backdrop-blur-sm transition-transform duration-200 group-hover:scale-105">
                  <Play
                    className="ml-0.5 h-4 w-4 fill-current"
                    aria-hidden="true"
                  />
                </span>
              </div>
            </>
          ) : thumbnailSrc && !thumbnailFailed ? (
            <Image
              src={thumbnailSrc}
              alt={item.title}
              fill
              sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
              preload={preload}
              className={`${
                hasDimensions ? "object-cover" : "object-contain"
              } transition-transform duration-300 ease-out group-hover:scale-[1.02]`}
              onError={() => setThumbnailFailed(true)}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center text-zinc-500">
              <ImageOff className="h-6 w-6 text-zinc-400" aria-hidden="true" />
              <span className="text-xs font-medium">Image failed to load</span>
            </div>
          )}
        </div>

        {/* Card Metadata */}
        <div className="space-y-2 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-[11px] font-medium text-zinc-700">
              {isVideo ? (
                <Film className="h-3 w-3 text-zinc-500" aria-hidden="true" />
              ) : (
                <ImageIcon
                  className="h-3 w-3 text-zinc-500"
                  aria-hidden="true"
                />
              )}
              {isVideo ? "Video" : "Image"}
            </span>

            {formattedDate ? (
              <time
                dateTime={item.uploadedAt}
                className="text-xs text-zinc-500"
              >
                {formattedDate}
              </time>
            ) : null}
          </div>

          <h2 className="text-sm font-semibold leading-snug text-zinc-900 sm:text-base">
            {item.title}
          </h2>

          {item.description ? (
            <p className="line-clamp-2 text-xs leading-relaxed text-zinc-600 sm:text-sm">
              {item.description}
            </p>
          ) : null}
        </div>
      </button>
    </article>
  );
}
