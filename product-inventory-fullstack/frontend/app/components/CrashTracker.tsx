"use client";

import { useEffect } from "react";
import { logger } from "lib/logger";


export function CrashTracker() {
  useEffect(() => {
    const handleError = (event: ErrorEvent) => {
      logger.error("Unhandled error (crash)", event.error || new Error(event.message), {
        message: event.message,
        filename: event.filename,
        lineno: event.lineno,
        colno: event.colno,
        stack: event.error?.stack,
        type: "unhandled_error",
      });
    };

   
    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      logger.error("Unhandled promise rejection (crash)", event.reason, {
        reason: event.reason,
        type: "unhandled_promise_rejection",
      });
    };

    window.addEventListener("error", handleError);
    window.addEventListener("unhandledrejection", handleUnhandledRejection);

    return () => {
      window.removeEventListener("error", handleError);
      window.removeEventListener("unhandledrejection", handleUnhandledRejection);
    };
  }, []);

  return null;
}
