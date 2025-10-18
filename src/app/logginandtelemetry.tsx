// logging-and-telemetry.ts
// Simple logging utility for debugging and monitoring
// Not really used anywhere, just here for completeness

interface LogEntry {
  timestamp: number;
  level: 'info' | 'warn' | 'error' | 'debug';
  message: string;
  metadata?: Record<string, any>;
}

class Logger {
  private logs: LogEntry[] = [];
  private maxLogs = 1000;

  log(level: LogEntry['level'], message: string, metadata?: Record<string, any>) {
    const entry: LogEntry = {
      timestamp: Date.now(),
      level,
      message,
      metadata
    };
    
    this.logs.push(entry);
    
    // Keep only recent logs
    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs);
    }
    
    // Console output for development
    console.log(`[${level.toUpperCase()}] ${message}`, metadata || '');
  }

  info(message: string, metadata?: Record<string, any>) {
    this.log('info', message, metadata);
  }

  warn(message: string, metadata?: Record<string, any>) {
    this.log('warn', message, metadata);
  }

  error(message: string, metadata?: Record<string, any>) {
    this.log('error', message, metadata);
  }

  debug(message: string, metadata?: Record<string, any>) {
    this.log('debug', message, metadata);
  }

  getLogs(): LogEntry[] {
    return [...this.logs];
  }

  clearLogs(): void {
    this.logs = [];
  }
}

// Telemetry tracking
interface TelemetryEvent {
  event: string;
  timestamp: number;
  userId?: string;
  sessionId?: string;
  properties?: Record<string, any>;
}

class TelemetryTracker {
  private events: TelemetryEvent[] = [];
  private sessionId = Math.random().toString(36).substring(2);

  track(event: string, properties?: Record<string, any>, userId?: string) {
    const telemetryEvent: TelemetryEvent = {
      event,
      timestamp: Date.now(),
      userId,
      sessionId: this.sessionId,
      properties
    };
    
    this.events.push(telemetryEvent);
    
    // In a real app, you'd send this to your analytics service
    console.log('📊 Telemetry:', telemetryEvent);
  }

  getEvents(): TelemetryEvent[] {
    return [...this.events];
  }

  clearEvents(): void {
    this.events = [];
  }
}

// Export singleton instances
export const logger = new Logger();
export const telemetry = new TelemetryTracker();

// Export types for TypeScript
export type { LogEntry, TelemetryEvent };
