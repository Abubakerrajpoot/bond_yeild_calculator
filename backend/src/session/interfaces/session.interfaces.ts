export enum SessionErrorCode {
    NOT_FOUND = 'SESSION_NOT_FOUND',
    INACTIVE = 'SESSION_INACTIVE',
    EXPIRED = 'SESSION_EXPIRED',
    MISSING = 'SESSION_MISSING',
}

export interface ISession {
    sessionId: string;
    fingerprint?: string;
    userAgent: string;
    ipAddress: string;
    isActive: boolean;
    expiresAt: Date;
    lastSeenAt: Date;
    calculationCount: number;
    createdAt: Date;
    updatedAt: Date;
}

export interface ISessionContext {
    sessionId: string;
    expiresAt: Date;
    calculationCount: number;
    isNew: boolean;
}
