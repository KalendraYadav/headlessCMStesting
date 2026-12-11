import { defineField, defineType } from "sanity";

export const mediaItemSchema = defineType({
  name: "mediaItem",
  title: "Media Item",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
      description: "Display title shown in the media gallery and preview modal.",
      validation: (rule) =>
        rule
          .required()
          .min(1)
          .max(160)
          .error("A title between 1 and 160 characters is required."),
    }),
    defineField({
      name: "description",
      title: "Description",
      type: "text",
      rows: 3,
      description: "Optional context or caption for this media item.",
    }),
    defineField({
      name: "mediaType",
      title: "Media Type",
      type: "string",
      initialValue: "image",
      options: {
        list: [
          { title: "Image", value: "image" },
          { title: "Video", value: "video" },
        ],
        layout: "radio",
      },
      validation: (rule) =>
        rule.required().error("Select whether this item is an image or video."),
    }),
    defineField({
      name: "image",
      title: "Image",
      type: "image",
      options: {
        hotspot: true,
        metadata: ["lqip"],
      },
      hidden: ({ document }) => document?.mediaType !== "image",
      validation: (rule) =>
        rule.custom((value, context) => {
          if (context.document?.mediaType === "image" && !value?.asset?._ref) {
            return "An image file is required when Media Type is Image.";
          }
          return true;
        }),
    }),
    defineField({
      name: "video",
      title: "Video",
      type: "file",
      description: "Upload an MP4 or WebM video for broad browser compatibility.",
      options: {
        accept: "video/mp4,video/webm,video/ogg,video/*",
      },
      hidden: ({ document }) => document?.mediaType !== "video",
      validation: (rule) =>
        rule.custom((value, context) => {
          if (context.document?.mediaType === "video" && !value?.asset?._ref) {
            return "A video file is required when Media Type is Video.";
          }
          return true;
        }),
    }),
    defineField({
      name: "uploadedAt",
      title: "Uploaded At",
      type: "datetime",
      initialValue: () => new Date().toISOString(),
    }),
  ],
  preview: {
    select: {
      title: "title",
      mediaType: "mediaType",
      media: "image",
      uploadedAt: "uploadedAt",
    },
    prepare({ title, mediaType, media, uploadedAt }) {
      const typeLabel = mediaType === "video" ? "Video" : "Image";
      const dateLabel =
        typeof uploadedAt === "string" && uploadedAt
          ? uploadedAt.slice(0, 10)
          : null;

      return {
        title: title || "Untitled Media",
        subtitle: dateLabel ? `${typeLabel} · ${dateLabel}` : typeLabel,
        media: mediaType === "image" ? media : undefined,
      };
    },
  },
});
