import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Cron } from '@nestjs/schedule';
import { v4 as uuid } from 'uuid';
import { SessionRepository } from './session.repository';
import { CreateSessionDto } from './dto/create-session.dto';
import { ISession, ISessionContext } from './interfaces/session.interfaces';
import {
    SessionNotFoundException,
    SessionInactiveException,
    SessionExpiredException,
} from './exceptions/session.exceptions';
import {
    SESSION_TTL_DAYS,
    MS_PER_DAY,
    CRON_CLEANUP_SCHEDULE,
} from '../common/constants/app.constants';

@Injectable()
export class SessionService {
    private readonly logger = new Logger(SessionService.name);

    constructor(
        private readonly repository: SessionRepository,
        private readonly configService: ConfigService,
    ) { }

    private buildExpiresAt(): Date {
        const days =
            this.configService.get<number>('SESSION_TTL_DAYS') ?? SESSION_TTL_DAYS;
        return new Date(Date.now() + days * MS_PER_DAY);
    }

    async createSession(
        dto: CreateSessionDto,
        userAgent: string,
        ipAddress: string,
    ): Promise<ISessionContext> {
        const sessionId = uuid();
        const expiresAt = this.buildExpiresAt();
        const lastSeenAt = new Date();

        await this.repository.create({
            sessionId,
            fingerprint: dto.fingerprint,
            userAgent,
            ipAddress,
            isActive: true,
            expiresAt,
            lastSeenAt,
            calculationCount: 0,
        });

        return {
            sessionId,
            expiresAt,
            calculationCount: 0,
            isNew: true,
        };
    }

    async validateSession(sessionId: string): Promise<ISession> {
        const session = await this.repository.findBySessionId(sessionId);

        if (session === null) {
            throw new SessionNotFoundException();
        }

        if (!session.isActive) {
            throw new SessionInactiveException();
        }

        if (session.expiresAt < new Date()) {
            throw new SessionExpiredException();
        }

        return session;
    }

    touchSession(sessionId: string): void {
        void this.repository.updateLastSeen(sessionId);
    }

    async getSessionContext(sessionId: string): Promise<ISessionContext> {
        const session = await this.validateSession(sessionId);
        return {
            sessionId: session.sessionId,
            expiresAt: session.expiresAt,
            calculationCount: session.calculationCount,
            isNew: false,
        };
    }

    async deactivateSession(sessionId: string): Promise<void> {
        await this.validateSession(sessionId);
        await this.repository.deactivate(sessionId);
    }

    async incrementCalculationCount(sessionId: string): Promise<void> {
        await this.repository.incrementCalculationCount(sessionId);
    }

    @Cron(CRON_CLEANUP_SCHEDULE)
    async cleanupExpiredSessions(): Promise<void> {
        const count = await this.repository.deleteExpired();
        this.logger.log(`Cleaned up ${count} expired sessions`);
    }
}
