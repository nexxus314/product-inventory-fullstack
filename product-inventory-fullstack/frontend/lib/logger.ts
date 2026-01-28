type LogLevel = "info" | "warn" | "error";

export interface LogEntry {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
}
/*
 * Usage:
 * - logger.info("Message", { context })
 * - logger.warn("Message", { context })
 * - logger.error("Message", error, { context })
 */
 class Logger {
  private formatMessage(level: LogLevel, message: string, context?: Record<string, unknown>): LogEntry {
    return {
      level,
      message,
      timestamp: new Date().toISOString(),
      ...(context && { context }),
    };
  }

  /**
   * Send log entry to monitoring service (if configured)
   * In production, this can be extended to send to CloudWatch, New Relic, etc.
   */
  private sendToMonitoring(entry: LogEntry): void {
    // Import dynamically to avoid issues if monitoring.ts has dependencies
    if (typeof window !== "undefined") {
      import("./monitoring")
        .then(({ sendToMonitoring }) => sendToMonitoring(entry))
        .catch(() => {
          // Fail silently if monitoring module fails to load
        });
    }
  }

  info(message: string, context?: Record<string, unknown>): void {
    const entry = this.formatMessage("info", message, context);
    // eslint-disable-next-line no-console
    console.log("[INFO]", entry);
    this.sendToMonitoring(entry);
  }

  warn(message: string, context?: Record<string, unknown>): void {
    const entry = this.formatMessage("warn", message, context);
    // eslint-disable-next-line no-console
    console.warn("[WARN]", entry);
    this.sendToMonitoring(entry);
  }

  error(message: string, error?: Error | unknown, context?: Record<string, unknown>): void {
    const entry = this.formatMessage("error", message, {
      ...context,
      ...(error instanceof Error && {
        error: {
          name: error.name,
          message: error.message,
          stack: error.stack,
        },
      }),
    });
    
    this.sendToMonitoring(entry);
  }
}

export const logger = new Logger();
