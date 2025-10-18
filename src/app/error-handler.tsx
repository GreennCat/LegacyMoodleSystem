// error-handler.ts
// Global error handling and logging
// Centralized error management system

interface ErrorContext {
  userId?: string;
  sessionId?: string;
  url?: string;
  userAgent?: string;
  timestamp: number;
}

interface ErrorReport {
  id: string;
  message: string;
  stack?: string;
  context: ErrorContext;
  severity: 'low' | 'medium' | 'high' | 'critical';
  category: 'network' | 'validation' | 'auth' | 'system' | 'unknown';
}

class ErrorHandler {
  private errorReports: ErrorReport[] = [];
  private maxReports = 100;

  handleError(error: Error, context?: Partial<ErrorContext>): string {
    const errorId = this.generateErrorId();
    const errorReport: ErrorReport = {
      id: errorId,
      message: error.message,
      stack: error.stack,
      context: {
        timestamp: Date.now(),
        url: typeof window !== 'undefined' ? window.location.href : undefined,
        userAgent: typeof window !== 'undefined' ? navigator.userAgent : undefined,
        ...context
      },
      severity: this.determineSeverity(error),
      category: this.categorizeError(error)
    };

    this.addErrorReport(errorReport);
    this.logError(errorReport);

    return errorId;
  }

  private generateErrorId(): string {
    return `ERR_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
  }

  private determineSeverity(error: Error): ErrorReport['severity'] {
    if (error.message.includes('Network') || error.message.includes('fetch')) {
      return 'medium';
    }
    if (error.message.includes('Authentication') || error.message.includes('Unauthorized')) {
      return 'high';
    }
    if (error.message.includes('Critical') || error.message.includes('Fatal')) {
      return 'critical';
    }
    return 'low';
  }

  private categorizeError(error: Error): ErrorReport['category'] {
    if (error.message.includes('Network') || error.message.includes('fetch')) {
      return 'network';
    }
    if (error.message.includes('Validation') || error.message.includes('Invalid')) {
      return 'validation';
    }
    if (error.message.includes('Auth') || error.message.includes('Login')) {
      return 'auth';
    }
    if (error.message.includes('System') || error.message.includes('Internal')) {
      return 'system';
    }
    return 'unknown';
  }

  private addErrorReport(report: ErrorReport): void {
    this.errorReports.push(report);
    
    // Keep only recent reports
    if (this.errorReports.length > this.maxReports) {
      this.errorReports = this.errorReports.slice(-this.maxReports);
    }
  }

  private logError(report: ErrorReport): void {
    const logLevel = report.severity === 'critical' ? 'error' : 
                    report.severity === 'high' ? 'warn' : 'info';
    
    console[logLevel](`🚨 Error [${report.id}]:`, {
      message: report.message,
      severity: report.severity,
      category: report.category,
      context: report.context
    });
  }

  getErrorReports(): ErrorReport[] {
    return [...this.errorReports];
  }

  getErrorStats() {
    const stats = {
      total: this.errorReports.length,
      bySeverity: {} as Record<string, number>,
      byCategory: {} as Record<string, number>,
      recent: this.errorReports.filter(r => 
        Date.now() - r.context.timestamp < 24 * 60 * 60 * 1000
      ).length
    };

    this.errorReports.forEach(report => {
      stats.bySeverity[report.severity] = (stats.bySeverity[report.severity] || 0) + 1;
      stats.byCategory[report.category] = (stats.byCategory[report.category] || 0) + 1;
    });

    return stats;
  }

  clearErrors(): void {
    this.errorReports = [];
  }
}

// Global error handler setup
const errorHandler = new ErrorHandler();

// Setup global error handlers
if (typeof window !== 'undefined') {
  window.addEventListener('error', (event) => {
    errorHandler.handleError(event.error, {
      url: window.location.href,
      userAgent: navigator.userAgent
    });
  });

  window.addEventListener('unhandledrejection', (event) => {
    const error = new Error(`Unhandled Promise Rejection: ${event.reason}`);
    errorHandler.handleError(error, {
      url: window.location.href,
      userAgent: navigator.userAgent
    });
  });
}

// Export singleton instance
export { errorHandler };

// Export types
export type { ErrorReport, ErrorContext };
