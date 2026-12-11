import type { MediaSourceConfig } from "@/lib/media/media-types";

interface FooterProps {
  source: MediaSourceConfig;
}

export function Footer({ source }: FooterProps) {
  return (
    <footer className="mt-auto border-t border-zinc-200/80 bg-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-2 px-4 py-6 text-xs text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <p className="font-medium text-zinc-700">Sanity Media Explorer</p>
        <p>{source.footerLabel}</p>
      </div>
    </footer>
  );
}
