import { LogEntry } from "./logger";

const MONITORING_TYPE = process.env.NEXT_PUBLIC_MONITORING_TYPE || "none";
const MONITORING_ENABLED = process.env.NODE_ENV === "production" && MONITORING_TYPE !== "none";


export async function sendToMonitoring(entry: LogEntry): Promise<void> {
  if (!MONITORING_ENABLED) {
    return;
  }

  try {
    switch (MONITORING_TYPE) {
      case "cloudwatch":
        await sendToCloudWatch(entry);
        break;
      case "newrelic":
        await sendToNewRelic(entry);
        break;
      case "api":
        await sendToBackendAPI(entry);
        break;
    }
  } catch (error) {
    // Fail silently - don't break app if monitoring fails
    console.warn("Failed to send to monitoring:", error);
  }
}

/**
 * Send to CloudWatch via backend API endpoint
 * Backend should forward logs to CloudWatch Logs
 */
async function sendToCloudWatch(entry: LogEntry): Promise<void> {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";
  const endpoint = `${API_BASE_URL}/api/logs`;

  await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...entry,
      source: "frontend",
      service: "product-inventory-frontend",
    }),
  });
}

/**
 * Send to New Relic Browser Agent
 * Requires @newrelic/browser-agent to be installed
 */
async function sendToNewRelic(entry: LogEntry): Promise<void> {
  // Check if New Relic is available
  if (typeof window !== "undefined" && (window as any).newrelic) {
    const newrelic = (window as any).newrelic;

    if (entry.level === "error") {
      // Send errors to New Relic
      newrelic.noticeError(new Error(entry.message), {
        ...entry.context,
        timestamp: entry.timestamp,
      });
    } else {
      // Send custom events for info/warn
      newrelic.addPageAction("log", {
        level: entry.level,
        message: entry.message,
        ...entry.context,
      });
    }
  }
}

/**
 * Send to custom backend API endpoint
 * Backend can forward to any monitoring service
 */
async function sendToBackendAPI(entry: LogEntry): Promise<void> {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";
  const endpoint = `${API_BASE_URL}/api/monitoring/logs`;

  await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(entry),
  });
}

/**
 * Send Web Vitals metrics to monitoring service
 **/
export function sendWebVital(metric: {
  name: string;
  value: number;
  id: string;
  delta: number;
  entries: PerformanceEntry[];
}): void {
  if (!MONITORING_ENABLED) {
    return;
  }

  const entry: LogEntry = {
    level: "info",
    message: `Web Vital: ${metric.name}`,
    timestamp: new Date().toISOString(),
    context: {
      metric: metric.name,
      value: metric.value,
      delta: metric.delta,
      id: metric.id,
    },
  };

  sendToMonitoring(entry);
}
