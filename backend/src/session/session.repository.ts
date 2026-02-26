import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Session, SessionDocument } from './entities/session.schema';
import { ISession } from './interfaces/session.interfaces';

@Injectable()
export class SessionRepository {
    constructor(
        @InjectModel(Session.name)
        private readonly model: Model<SessionDocument>,
    ) { }

    async create(data: Partial<ISession>): Promise<ISession> {
        const doc = new this.model(data);
        const saved = await doc.save();
        return saved.toObject() as unknown as ISession;
    }

    async findBySessionId(sessionId: string): Promise<ISession | null> {
        const doc = await this.model
            .findOne({ sessionId })
            .lean<ISession>()
            .exec();
        return doc ?? null;
    }

    async updateLastSeen(sessionId: string): Promise<void> {
        await this.model
            .findOneAndUpdate({ sessionId }, { lastSeenAt: new Date() })
            .exec();
    }

    async incrementCalculationCount(sessionId: string): Promise<void> {
        await this.model
            .findOneAndUpdate({ sessionId }, { $inc: { calculationCount: 1 } })
            .exec();
    }

    async deactivate(sessionId: string): Promise<void> {
        await this.model
            .findOneAndUpdate({ sessionId }, { isActive: false })
            .exec();
    }

    async deleteExpired(): Promise<number> {
        const result = await this.model
            .deleteMany({ expiresAt: { $lt: new Date() } })
            .exec();
        return result.deletedCount;
    }
}
