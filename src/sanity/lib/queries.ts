import { defineQuery } from "next-sanity";

export const MEDIA_ITEMS_QUERY = defineQuery(`
  *[_type == "mediaItem"] | order(coalesce(uploadedAt, _createdAt) desc) {
    _id,
    _createdAt,
    title,
    description,
    mediaType,
    uploadedAt,
    image {
      asset->{
        _id,
        url,
        mimeType,
        metadata {
          dimensions {
            width,
            height,
            aspectRatio
          }
        }
      },
      hotspot,
      crop
    },
    video {
      asset->{
        _id,
        url,
        mimeType,
        originalFilename,
        size
      }
    }
  }
`);
