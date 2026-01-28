import { logger } from "./logger";
import { sendWebVital } from "./monitoring";

/*
 * Web Vitals Metric interface (matches web-vitals library)
 */
export interface WebVitalsMetric {
  name: string;
  value: number;
  id: string;
  delta: number;
  rating: "good" | "needs-improvement" | "poor";
  entries?: PerformanceEntry[];
}

/**
 * Reports Web Vitals metrics (LCP, INP, CLS) to the logger and monitoring service
 * Sends to monitoring service in production
 **/
export function reportWebVitals(metric: WebVitalsMetric): void {
  // Log locally
  logger.info("Web Vitals", {
    metric: metric.name,
    value: metric.value,
    rating: metric.rating,
    id: metric.id,
    delta: metric.delta,
  });

  // Send to monitoring service (CloudWatch/New Relic)
  sendWebVital({
    name: metric.name,
    value: metric.value,
    id: metric.id,
    delta: metric.delta,
    entries: metric.entries || [],
  });
}
