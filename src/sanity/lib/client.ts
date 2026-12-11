import { createClient, type SanityClient } from "next-sanity";
import { apiVersion, assertSanityEnv, dataset, isSanityConfigured, projectId } from "../env";

export const client: SanityClient | null = isSanityConfigured
  ? createClient({
      projectId,
      dataset,
      apiVersion,
      useCdn: false,
      perspective: "published",
    })
  : null;

export function getSanityClient(): SanityClient {
  const env = assertSanityEnv();
  if (client) {
    return client;
  }

  return createClient({
    projectId: env.projectId,
    dataset: env.dataset,
    apiVersion: env.apiVersion,
    useCdn: false,
    perspective: "published",
  });
}
