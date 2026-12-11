import { Layers } from "lucide-react";
import type { MediaSourceConfig } from "@/lib/media/media-types";

interface HeaderProps {
  source: MediaSourceConfig;
}

export function Header({ source }: HeaderProps) {
  const isSanity = source.kind === "sanity";

  return (
    <header className="border-b border-zinc-200/80 bg-white/90 backdrop-blur-sm">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 sm:items-center">
          <div
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-zinc-200 bg-zinc-50 text-zinc-800"
            aria-hidden="true"
          >
            <Layers className="h-4 w-4" />
          </div>
          <div className="min-w-0">
            <span className="block text-base font-semibold tracking-tight text-zinc-900 sm:text-lg">
              Sanity Media Explorer
            </span>
            <p className="text-xs text-zinc-500 sm:text-sm">
              Explore media managed through Sanity CMS.
            </p>
          </div>
        </div>

        <div className="flex shrink-0 items-center self-start sm:self-center">
          <span
            className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-medium text-zinc-700"
            aria-label={`Active content ${source.badgeLabel}`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isSanity ? "bg-emerald-500" : "bg-amber-500"
              }`}
              aria-hidden="true"
            />
            {source.badgeLabel}
          </span>
        </div>
      </div>
    </header>
  );
}
