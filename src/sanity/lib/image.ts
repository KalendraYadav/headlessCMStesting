import {
  createImageUrlBuilder,
  type SanityImageSource,
} from "@sanity/image-url";
import { dataset, isSanityConfigured, projectId } from "../env";

const builder = isSanityConfigured
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export function urlForImage(source: SanityImageSource) {
  if (!builder) {
    throw new Error(
      "Cannot build Sanity image URL: Sanity project configuration is incomplete."
    );
  }
  return builder.image(source);
}
