export function GallerySkeleton() {
  const cardRatios = [
    "aspect-[3/2]",
    "aspect-[3/4]",
    "aspect-video",
    "aspect-[4/5]",
    "aspect-[3/2]",
    "aspect-[4/3]",
  ];

  return (
    <div className="space-y-8" aria-busy="true" aria-label="Loading media gallery">
      {/* Stats skeleton */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {[0, 1, 2].map((index) => (
          <div
            key={index}
            className="rounded-xl border border-zinc-200/80 bg-white p-5"
          >
            <div className="h-3.5 w-24 animate-pulse rounded bg-zinc-200" />
            <div className="mt-3 h-7 w-14 animate-pulse rounded bg-zinc-200" />
          </div>
        ))}
      </div>

      {/* Filters skeleton */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200/80 pb-4">
        <div className="flex gap-2">
          {[0, 1, 2].map((index) => (
            <div
              key={index}
              className="h-10 w-24 animate-pulse rounded-lg bg-zinc-200"
            />
          ))}
        </div>
        <div className="h-4 w-32 animate-pulse rounded bg-zinc-200" />
      </div>

      {/* Gallery masonry skeleton */}
      <div className="columns-1 gap-6 sm:columns-2 lg:columns-3">
        {cardRatios.map((ratioClass, index) => (
          <div
            key={index}
            className="mb-6 break-inside-avoid overflow-hidden rounded-2xl border border-zinc-200/80 bg-white"
          >
            <div className={`w-full animate-pulse bg-zinc-200/80 ${ratioClass}`} />
            <div className="space-y-2.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="h-5 w-16 animate-pulse rounded-full bg-zinc-200" />
                <div className="h-3.5 w-20 animate-pulse rounded bg-zinc-200" />
              </div>
              <div className="h-5 w-3/4 animate-pulse rounded bg-zinc-200" />
              <div className="h-4 w-full animate-pulse rounded bg-zinc-100" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
