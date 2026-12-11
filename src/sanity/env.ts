export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2026-12-12";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "";

export const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "";

export const isSanityConfigured = Boolean(projectId && dataset);

export function assertSanityEnv(): {
  projectId: string;
  dataset: string;
  apiVersion: string;
} {
  if (!projectId) {
    throw new Error(
      "Missing environment variable: NEXT_PUBLIC_SANITY_PROJECT_ID"
    );
  }
  if (!dataset) {
    throw new Error(
      "Missing environment variable: NEXT_PUBLIC_SANITY_DATASET"
    );
  }
  return { projectId, dataset, apiVersion };
}
