"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Film, ImageIcon, ImageOff, VideoOff, X } from "lucide-react";
import type { MediaItem } from "@/lib/media/media-types";
import {
  formatMediaDate,
  formatMediaDimensions,
} from "@/lib/media/media-utils";

interface MediaPreviewProps {
  item: MediaItem | null;
  onClose: () => void;
}

export function MediaPreview({ item, onClose }: MediaPreviewProps) {
  const [failedItemId, setFailedItemId] = useState<string | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const mediaError = Boolean(item && failedItemId === item.id);

  useEffect(() => {
    if (!item) {
      return;
    }

    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      previousFocusRef.current?.focus();
    };
  }, [item, onClose]);

  if (!item) {
    return null;
  }

  const isVideo = item.type === "video";
  const hasPrimaryUrl = Boolean(item.url);
  const hasUnsupportedVideoMime =
    isVideo &&
    Boolean(item.mimeType) &&
    !item.mimeType!.toLowerCase().startsWith("video/");
  const formattedDate = formatMediaDate(item.uploadedAt);
  const dimensions = formatMediaDimensions(item.width, item.height);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-zinc-950/70 p-3 backdrop-blur-xs sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="media-preview-title"
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative flex max-h-[92dvh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xl">
        {/* Top bar */}
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200/80 px-4 py-3.5 sm:px-6 sm:py-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-2.5 py-0.5 text-xs font-medium text-zinc-700">
                {isVideo ? (
                  <Film className="h-3.5 w-3.5 text-zinc-500" aria-hidden="true" />
                ) : (
                  <ImageIcon
                    className="h-3.5 w-3.5 text-zinc-500"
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
            <h2
              id="media-preview-title"
              className="mt-1.5 truncate text-base font-semibold text-zinc-900 sm:text-lg"
            >
              {item.title}
            </h2>
          </div>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close preview"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-white text-zinc-600 transition-colors hover:bg-zinc-100 hover:text-zinc-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Media Display Area */}
        <div className="flex flex-1 flex-col overflow-y-auto">
          <div className="flex min-h-[240px] items-center justify-center bg-zinc-100/80 p-3 sm:min-h-[340px] sm:p-6">
            {!hasPrimaryUrl || hasUnsupportedVideoMime || mediaError ? (
              <div className="flex flex-col items-center justify-center gap-2.5 py-10 text-center text-zinc-500">
                {isVideo ? (
                  <VideoOff
                    className="h-8 w-8 text-zinc-400"
                    aria-hidden="true"
                  />
                ) : (
                  <ImageOff
                    className="h-8 w-8 text-zinc-400"
                    aria-hidden="true"
                  />
                )}
                <p className="text-sm font-medium text-zinc-700">
                  {!hasPrimaryUrl
                    ? "Media URL unavailable"
                    : isVideo
                      ? "Video cannot be played in this browser"
                      : "Image failed to load"}
                </p>
                <p className="max-w-sm text-xs text-zinc-500">
                  {!hasPrimaryUrl
                    ? "This media record does not currently have an accessible asset URL."
                    : isVideo
                      ? "This video format may not be supported by your browser or failed to stream."
                      : "The remote media file could not be loaded right now."}
                </p>
                {hasPrimaryUrl && isVideo ? (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-1 inline-flex items-center rounded-lg border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-700 transition-colors hover:bg-zinc-50"
                  >
                    Open video file
                  </a>
                ) : null}
              </div>
            ) : isVideo ? (
              <video
                key={item.id}
                src={item.url}
                poster={item.thumbnailUrl}
                controls
                preload="metadata"
                playsInline
                onError={() => setFailedItemId(item.id)}
                className="max-h-[62dvh] w-full rounded-lg bg-zinc-950 object-contain"
              >
                Your browser does not support embedded HTML5 video playback.
              </video>
            ) : (
              <Image
                src={item.url}
                alt={item.title}
                width={item.width ?? 1200}
                height={item.height ?? 900}
                sizes="(max-width: 768px) 95vw, 880px"
                onError={() => setFailedItemId(item.id)}
                className="h-auto max-h-[62dvh] w-auto max-w-full rounded-lg object-contain"
              />
            )}
          </div>

          {/* Optional Description and Technical Metadata */}
          {(item.description || dimensions || item.mimeType) && (
            <div className="space-y-3 border-t border-zinc-200/80 bg-white px-4 py-4 sm:px-6">
              {item.description ? (
                <p className="text-sm leading-relaxed text-zinc-600">
                  {item.description}
                </p>
              ) : null}

              {(dimensions || item.mimeType) && (
                <dl className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-zinc-500">
                  {dimensions ? (
                    <div className="flex items-center gap-1.5">
                      <dt className="font-medium text-zinc-700">Dimensions:</dt>
                      <dd className="font-mono">{dimensions}</dd>
                    </div>
                  ) : null}
                  {item.mimeType ? (
                    <div className="flex items-center gap-1.5">
                      <dt className="font-medium text-zinc-700">Format:</dt>
                      <dd className="font-mono">{item.mimeType}</dd>
                    </div>
                  ) : null}
                </dl>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
