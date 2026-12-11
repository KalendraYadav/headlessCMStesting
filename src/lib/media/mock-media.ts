import type { MediaItem } from "./media-types";

/**
 * Centralized mock media dataset used prior to Sanity CMS integration.
 * Includes varied aspect ratios, image/video formats, and optional metadata
 * to validate defensive rendering across all devices.
 */
export const MOCK_MEDIA_ITEMS: MediaItem[] = [
  {
    id: "mock-img-01",
    title: "Alpine Dawn Over Yosemite Valley",
    description:
      "Early morning light across granite cliffs and reflective valley waters.",
    type: "image",
    url: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1600&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=640&q=75",
    uploadedAt: "2026-11-18T09:30:00.000Z",
    width: 1600,
    height: 1067,
    mimeType: "image/jpeg",
  },
  {
    id: "mock-vid-01",
    title: "Sintel Open Movie Trailer",
    description:
      "Cinematic widescreen animation sample demonstrating responsive HTML5 video delivery.",
    type: "video",
    url: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    thumbnailUrl: "https://media.w3.org/2010/05/sintel/poster.png",
    uploadedAt: "2026-11-16T14:15:00.000Z",
    width: 1280,
    height: 544,
    mimeType: "video/mp4",
  },
  {
    id: "mock-img-02",
    title: "Minimalist Studio Interior",
    description:
      "Vertical architectural study highlighting daylight balance and clean spatial lines.",
    type: "image",
    url: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=1200&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=75",
    uploadedAt: "2026-11-14T11:00:00.000Z",
    width: 900,
    height: 1200,
    mimeType: "image/jpeg",
  },
  {
    id: "mock-img-03",
    title: "Misty Mountain Ridge at First Light",
    description:
      "Layered highland ridgelines captured in wide format for desktop hero testing.",
    type: "image",
    url: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1600&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=640&q=75",
    uploadedAt: "2026-11-11T07:45:00.000Z",
    width: 1600,
    height: 900,
    mimeType: "image/jpeg",
  },
  {
    id: "mock-vid-02",
    title: "Botanical Bloom Time-Lapse",
    description:
      "Short macro clip validating native video playback controls and metadata preloading.",
    type: "video",
    url: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=640&q=75",
    uploadedAt: "2026-11-09T16:20:00.000Z",
    width: 960,
    height: 540,
    mimeType: "video/mp4",
  },
  {
    id: "mock-img-04",
    title: "Editorial Portrait in Natural Light",
    description:
      "Portrait-oriented frame testing aspect-ratio preservation without cropping.",
    type: "image",
    url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1080&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=540&q=75",
    uploadedAt: "2026-11-05T13:10:00.000Z",
    width: 900,
    height: 1125,
    mimeType: "image/jpeg",
  },
  {
    id: "mock-img-05",
    title: "Glass Curtain Wall Geometry",
    description:
      "High-contrast architectural facade photographed from street level.",
    type: "image",
    url: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=640&q=75",
    uploadedAt: "2026-11-02T10:05:00.000Z",
    width: 1200,
    height: 800,
    mimeType: "image/jpeg",
  },
  {
    id: "mock-vid-03",
    title: "Big Buck Bunny Preview",
    description:
      "Standard 16:9 open-source animated reel served with an external poster frame.",
    type: "video",
    url: "https://media.w3.org/2010/05/bunny/trailer.mp4",
    thumbnailUrl: "https://media.w3.org/2010/05/bunny/poster.png",
    uploadedAt: "2026-10-29T18:40:00.000Z",
    width: 1280,
    height: 720,
    mimeType: "video/mp4",
  },
  {
    id: "mock-img-06",
    title: "Alpine Lake Reflection",
    type: "image",
    url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1600&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=640&q=75",
    width: 1600,
    height: 1067,
    mimeType: "image/jpeg",
  },
  {
    id: "mock-img-07",
    title: "Pacific Shoreline Horizon",
    description:
      "Coastal horizon study demonstrating clean image scaling across mobile and desktop viewports.",
    type: "image",
    url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1400&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=640&q=75",
    uploadedAt: "2026-10-21T08:50:00.000Z",
    width: 1200,
    height: 800,
    mimeType: "image/jpeg",
  },
  {
    id: "mock-vid-04",
    title: "Motion Compression Reference Clip",
    type: "video",
    url: "https://www.w3schools.com/html/mov_bbb.mp4",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=640&q=75",
    uploadedAt: "2026-10-15T12:00:00.000Z",
    width: 640,
    height: 360,
    mimeType: "video/mp4",
  },
  {
    id: "mock-img-08",
    title: "Starlit Highland Night",
    description:
      "Low-light mountain silhouette under clear atmospheric conditions.",
    type: "image",
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1400&q=85",
    thumbnailUrl:
      "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=640&q=75",
    uploadedAt: "2026-10-10T22:15:00.000Z",
    width: 1200,
    height: 900,
    mimeType: "image/jpeg",
  },
];
