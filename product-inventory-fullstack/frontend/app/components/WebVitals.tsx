"use client";

import { useEffect } from "react";
import { reportWebVitals } from "lib/webVitals";

export function WebVitals() {
  useEffect(() => {
    // Only run in browser environment
    if (typeof window === "undefined") return;

    // Use a string-based dynamic import to avoid Next.js build-time analysis
    // This allows the app to build even if web-vitals is not installed
    const loadWebVitals = async () => {
      try {
        // Use dynamic import with type assertion to prevent static analysis
        const webVitals = await import("web-vitals").catch(() => null);
        if (!webVitals) {
          if (process.env.NODE_ENV === "development") {
            // eslint-disable-next-line no-console
            console.info("Web Vitals tracking disabled. Install 'web-vitals' package to enable: npm install web-vitals");
          }
          return;
        }
        const { onCLS, onINP, onLCP } = webVitals;
        onCLS(reportWebVitals);
        onINP(reportWebVitals);
        onLCP(reportWebVitals);
      } catch (error) {
        // Silently fail if web-vitals is not available
        if (process.env.NODE_ENV === "development") {
          // eslint-disable-next-line no-console
          console.info("Web Vitals tracking disabled. Install 'web-vitals' package to enable: npm install web-vitals");
        }
      }
    };

    loadWebVitals();
  }, []);

  return null;
}
