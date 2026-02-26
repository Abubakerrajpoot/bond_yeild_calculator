import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';

export type SessionDocument = Session & Document;

@Schema({ timestamps: true, collection: 'sessions' })
export class Session {
    @Prop({ type: String, required: true, unique: true, index: true })
    sessionId!: string;

    @Prop({ type: String, required: false })
    fingerprint?: string;

    @Prop({ type: String, required: true })
    userAgent!: string;

    @Prop({ type: String, required: true })
    ipAddress!: string;

    @Prop({ type: Boolean, required: true, default: true })
    isActive!: boolean;

    @Prop({ type: Date, required: true })
    expiresAt!: Date;

    @Prop({ type: Date, required: true })
    lastSeenAt!: Date;

    @Prop({ type: Number, required: true, default: 0 })
    calculationCount!: number;
}

export const SessionSchema = SchemaFactory.createForClass(Session);
