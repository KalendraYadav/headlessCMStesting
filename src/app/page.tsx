import { Suspense } from "react";
import { Film, ImageIcon, Layers } from "lucide-react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MediaGallery } from "@/components/gallery/MediaGallery";
import { GallerySkeleton } from "@/components/gallery/GallerySkeleton";
import {
  getMediaCollection,
  getMediaSourceConfig,
} from "@/lib/media/media-provider";

async function MediaSection() {
  const { items, stats, error } = await getMediaCollection();

  const statCards = [
    {
      label: "Total Media Items",
      value: stats.total,
      icon: Layers,
    },
    {
      label: "Total Images",
      value: stats.images,
      icon: ImageIcon,
    },
    {
      label: "Total Videos",
      value: stats.videos,
      icon: Film,
    },
  ];

  return (
    <div className="space-y-10">
      {/* Media Statistics */}
      <section aria-label="Media statistics">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {statCards.map(({ label, value, icon: Icon }) => (
            <div
              key={label}
              className="flex items-center justify-between rounded-xl border border-zinc-200/80 bg-white px-5 py-4"
            >
              <div>
                <p className="text-xs font-medium uppercase tracking-wider text-zinc-500">
                  {label}
                </p>
                <p className="mt-1.5 text-2xl font-semibold tracking-tight tabular-nums text-zinc-900">
                  {value}
                </p>
              </div>
              <div
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-zinc-200/80 bg-zinc-50 text-zinc-600"
                aria-hidden="true"
              >
                <Icon className="h-4 w-4" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Responsive Media Gallery */}
      <MediaGallery items={items} stats={stats} error={error} />
    </div>
  );
}

export default function HomePage() {
  const sourceConfig = getMediaSourceConfig();

  return (
    <div className="flex min-h-screen flex-col">
      <Header source={sourceConfig} />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
        {/* Introduction Section */}
        <section className="mb-10 max-w-2xl">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-900 sm:text-4xl">
            Your Media, Everywhere.
          </h1>
          <p className="mt-3 text-base leading-relaxed text-zinc-600 sm:text-lg">
            A simple demonstration of how centrally managed images and videos can
            be delivered across multiple devices using Sanity CMS.
          </p>
        </section>

        <Suspense fallback={<GallerySkeleton />}>
          <MediaSection />
        </Suspense>
      </main>

      <Footer source={sourceConfig} />
    </div>
  );
}
