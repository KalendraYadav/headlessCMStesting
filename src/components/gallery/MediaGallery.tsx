"use client";

import { useMemo, useState } from "react";
import type {
  MediaFilter,
  MediaItem,
  MediaStats,
} from "@/lib/media/media-types";
import { EmptyState } from "@/components/ui/EmptyState";
import { ErrorState } from "@/components/ui/ErrorState";
import { GalleryFilters } from "./GalleryFilters";
import { MediaCard } from "./MediaCard";
import { MediaPreview } from "./MediaPreview";

interface MediaGalleryProps {
  items: MediaItem[];
  stats: MediaStats;
  error?: string;
}

export function MediaGallery({ items, stats, error }: MediaGalleryProps) {
  const [activeFilter, setActiveFilter] = useState<MediaFilter>("all");
  const [selectedItem, setSelectedItem] = useState<MediaItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") {
      return items;
    }
    return items.filter((item) => item.type === activeFilter);
  }, [items, activeFilter]);

  if (error) {
    return (
      <ErrorState
        title="Unable to retrieve media"
        message={error}
        onRetry={() => window.location.reload()}
      />
    );
  }

  if (items.length === 0) {
    return (
      <EmptyState
        title="No media available"
        description="There are currently no images or videos in the active media source. Add media records to display them here."
      />
    );
  }

  const emptyFilterLabel =
    activeFilter === "image"
      ? "images"
      : activeFilter === "video"
        ? "videos"
        : "media items";

  return (
    <section aria-label="Media gallery" className="space-y-6">
      <GalleryFilters
        activeFilter={activeFilter}
        stats={stats}
        visibleCount={filteredItems.length}
        onChange={setActiveFilter}
      />

      {filteredItems.length === 0 ? (
        <EmptyState
          title={`No ${emptyFilterLabel} found`}
          description={`No ${emptyFilterLabel} match the selected filter in the current dataset.`}
          actionLabel="Show all media"
          onAction={() => setActiveFilter("all")}
        />
      ) : (
        <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
          {filteredItems.map((item, index) => (
            <MediaCard
              key={item.id}
              item={item}
              preload={index < 3}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      )}

      <MediaPreview item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
