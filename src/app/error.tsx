"use client";

import { ErrorState } from "@/components/ui/ErrorState";

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ error, reset }: GlobalErrorProps) {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 items-center justify-center px-4 py-16 sm:px-6">
      <div className="w-full">
        <ErrorState
          title="Something went wrong"
          message={
            error.message ||
            "An unexpected error occurred while rendering Sanity Media Explorer."
          }
          actionLabel="Reload view"
          onRetry={reset}
        />
      </div>
    </main>
  );
}
