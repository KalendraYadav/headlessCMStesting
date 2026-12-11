"use client";

import { Film, ImageIcon, LayoutGrid } from "lucide-react";
import type { MediaFilter, MediaStats } from "@/lib/media/media-types";

interface GalleryFiltersProps {
  activeFilter: MediaFilter;
  stats: MediaStats;
  visibleCount: number;
  onChange: (filter: MediaFilter) => void;
}

export function GalleryFilters({
  activeFilter,
  stats,
  visibleCount,
  onChange,
}: GalleryFiltersProps) {
  const filterOptions: Array<{
    value: MediaFilter;
    label: string;
    count: number;
    icon: typeof LayoutGrid;
  }> = [
    { value: "all", label: "All", count: stats.total, icon: LayoutGrid },
    { value: "image", label: "Images", count: stats.images, icon: ImageIcon },
    { value: "video", label: "Videos", count: stats.videos, icon: Film },
  ];

  return (
    <div className="flex flex-col gap-3 border-b border-zinc-200/80 pb-5 sm:flex-row sm:items-center sm:justify-between">
      <div
        className="flex flex-wrap items-center gap-2"
        role="group"
        aria-label="Filter media by type"
      >
        {filterOptions.map(({ value, label, count, icon: Icon }) => {
          const isActive = activeFilter === value;

          return (
            <button
              key={value}
              type="button"
              aria-pressed={isActive}
              onClick={() => onChange(value)}
              className={`inline-flex min-h-10 items-center gap-2 rounded-lg border px-3.5 py-2 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900 ${
                isActive
                  ? "border-zinc-900 bg-zinc-900 text-white"
                  : "border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300 hover:bg-zinc-100/70"
              }`}
            >
              <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{label}</span>
              <span
                className={`rounded-full px-1.5 py-0.5 text-xs tabular-nums ${
                  isActive
                    ? "bg-white/15 text-white"
                    : "bg-zinc-100 text-zinc-600"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <p className="text-xs font-medium text-zinc-500 sm:text-sm">
        Showing <span className="tabular-nums text-zinc-900">{visibleCount}</span>{" "}
        {visibleCount === 1 ? "item" : "items"}
      </p>
    </div>
  );
}
