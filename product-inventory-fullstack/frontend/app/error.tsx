"use client";

import { useEffect } from "react";
import { logger } from "lib/logger";
import { Button } from "@/components/ui/button";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    logger.error("Application error", error, {
      digest: error.digest,
    });
  }, [error]);

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-8 text-center bg-coffee-50">
      <div className="max-w-md w-full bg-latte-50 rounded-xl shadow-lg p-8 border border-coffee-200">
        <div className="text-red-500 mb-4">
          <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
          </svg>
        </div>
        <h2 className="text-2xl mb-4 font-bold text-coffee-900">
          Something went wrong!
        </h2>
        <p className="mb-8 text-coffee-700">{error.message}</p>
        <Button
          onClick={() => reset()}
          size="lg"
        >
          Try again
        </Button>
      </div>
    </div>
  );
}
