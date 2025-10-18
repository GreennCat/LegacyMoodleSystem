// refactoring-session-manager.ts
// Session management utility for handling user sessions
// Part of the legacy system refactoring effort

interface Session {
  id: string;
  userId: string;
  createdAt: number;
  lastAccessedAt: number;
  expiresAt: number;
  userAgent?: string;
  ipAddress?: string;
  isActive: boolean;
}

interface SessionConfig {
  maxSessionsPerUser: number;
  sessionTimeoutMinutes: number;
  cleanupIntervalMinutes: number;
}

class SessionManager {
  private sessions = new Map<string, Session>();
  private userSessions = new Map<string, string[]>(); // userId -> sessionIds[]
  private config: SessionConfig;

  constructor(config: Partial<SessionConfig> = {}) {
    this.config = {
      maxSessionsPerUser: 5,
      sessionTimeoutMinutes: 30,
      cleanupIntervalMinutes: 10,
      ...config
    };

    // Start cleanup interval
    this.startCleanupInterval();
  }

  createSession(userId: string, userAgent?: string, ipAddress?: string): string {
    const sessionId = this.generateSessionId();
    const now = Date.now();
    const expiresAt = now + (this.config.sessionTimeoutMinutes * 60 * 1000);

    const session: Session = {
      id: sessionId,
      userId,
      createdAt: now,
      lastAccessedAt: now,
      expiresAt,
      userAgent,
      ipAddress,
      isActive: true
    };

    // Clean up old sessions for this user
    this.cleanupUserSessions(userId);

    // Add new session
    this.sessions.set(sessionId, session);
    
    // Track user sessions
    const userSessionIds = this.userSessions.get(userId) || [];
    userSessionIds.push(sessionId);
    this.userSessions.set(userId, userSessionIds);

    return sessionId;
  }

  getSession(sessionId: string): Session | null {
    const session = this.sessions.get(sessionId);
    if (!session || !session.isActive) {
      return null;
    }

    // Check if session is expired
    if (Date.now() > session.expiresAt) {
      this.invalidateSession(sessionId);
      return null;
    }

    // Update last accessed time
    session.lastAccessedAt = Date.now();
    return session;
  }

  invalidateSession(sessionId: string): boolean {
    const session = this.sessions.get(sessionId);
    if (!session) return false;

    session.isActive = false;
    
    // Remove from user sessions tracking
    const userSessionIds = this.userSessions.get(session.userId) || [];
    const index = userSessionIds.indexOf(sessionId);
    if (index > -1) {
      userSessionIds.splice(index, 1);
      this.userSessions.set(session.userId, userSessionIds);
    }

    return true;
  }

  invalidateUserSessions(userId: string): number {
    const userSessionIds = this.userSessions.get(userId) || [];
    let invalidatedCount = 0;

    userSessionIds.forEach(sessionId => {
      if (this.invalidateSession(sessionId)) {
        invalidatedCount++;
      }
    });

    this.userSessions.delete(userId);
    return invalidatedCount;
  }

  getUserSessions(userId: string): Session[] {
    const userSessionIds = this.userSessions.get(userId) || [];
    return userSessionIds
      .map(sessionId => this.sessions.get(sessionId))
      .filter((session): session is Session => session !== undefined && session.isActive);
  }

  private generateSessionId(): string {
    return Math.random().toString(36).substring(2) + Date.now().toString(36);
  }

  private cleanupUserSessions(userId: string): void {
    const userSessionIds = this.userSessions.get(userId) || [];
    
    if (userSessionIds.length >= this.config.maxSessionsPerUser) {
      // Remove oldest sessions
      const sessionsToRemove = userSessionIds.slice(0, userSessionIds.length - this.config.maxSessionsPerUser + 1);
      sessionsToRemove.forEach(sessionId => {
        this.invalidateSession(sessionId);
      });
    }
  }

  private startCleanupInterval(): void {
    setInterval(() => {
      this.cleanupExpiredSessions();
    }, this.config.cleanupIntervalMinutes * 60 * 1000);
  }

  private cleanupExpiredSessions(): void {
    const now = Date.now();
    const expiredSessions: string[] = [];

    this.sessions.forEach((session, sessionId) => {
      if (now > session.expiresAt) {
        expiredSessions.push(sessionId);
      }
    });

    expiredSessions.forEach(sessionId => {
      this.invalidateSession(sessionId);
    });

    if (expiredSessions.length > 0) {
      console.log(`🧹 Cleaned up ${expiredSessions.length} expired sessions`);
    }
  }

  getStats(): { totalSessions: number; activeSessions: number; totalUsers: number } {
    const activeSessions = Array.from(this.sessions.values()).filter(s => s.isActive).length;
    return {
      totalSessions: this.sessions.size,
      activeSessions,
      totalUsers: this.userSessions.size
    };
  }
}

// Export singleton instance
export const sessionManager = new SessionManager();

// Export types
export type { Session, SessionConfig };
