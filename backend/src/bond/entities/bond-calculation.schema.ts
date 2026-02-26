import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import {
    CouponFrequency,
    PremiumDiscountStatus,
} from '../interfaces/bond.interfaces';

export type BondCalculationDocument = BondCalculation & Document;

@Schema({ _id: false })
class CashFlowPeriodSchema {
    @Prop({ type: Number, required: true })
    period!: number;

    @Prop({ type: String, required: true })
    paymentDate!: string;

    @Prop({ type: Number, required: true })
    couponPayment!: number;

    @Prop({ type: Number, required: true })
    principalRepayment!: number;

    @Prop({ type: Number, required: true })
    cumulativeInterest!: number;

    @Prop({ type: Number, required: true })
    remainingPrincipal!: number;
}

const CashFlowPeriodMongoSchema =
    SchemaFactory.createForClass(CashFlowPeriodSchema);

@Schema({ _id: false })
class BondInputsSchema {
    @Prop({ type: Number, required: true })
    faceValue!: number;

    @Prop({ type: Number, required: true })
    couponRate!: number;

    @Prop({ type: Number, required: true })
    marketPrice!: number;

    @Prop({ type: Number, required: true })
    yearsToMaturity!: number;

    @Prop({
        type: String,
        enum: Object.values(CouponFrequency),
        required: true,
    })
    couponFrequency!: string;
}

const BondInputsMongoSchema = SchemaFactory.createForClass(BondInputsSchema);

@Schema({ _id: false })
class BondOutputsSchema {
    @Prop({ type: Number, required: true })
    currentYield!: number;

    @Prop({ type: Number, required: true })
    ytm!: number;

    @Prop({ type: Number, required: true })
    totalInterestEarned!: number;

    @Prop({
        type: String,
        enum: Object.values(PremiumDiscountStatus),
        required: true,
    })
    premiumOrDiscount!: string;

    @Prop({ type: Number, required: true })
    premiumOrDiscountAmount!: number;
}

const BondOutputsMongoSchema =
    SchemaFactory.createForClass(BondOutputsSchema);

@Schema({ timestamps: true, collection: 'bond_calculations' })
export class BondCalculation {
    @Prop({ type: String, required: true, index: true })
    sessionId!: string;

    @Prop({ type: BondInputsMongoSchema, required: true })
    inputs!: BondInputsSchema;

    @Prop({ type: BondOutputsMongoSchema, required: true })
    outputs!: BondOutputsSchema;

    @Prop({ type: [CashFlowPeriodMongoSchema], required: true })
    cashFlowSchedule!: CashFlowPeriodSchema[];
}

export const BondCalculationSchema =
    SchemaFactory.createForClass(BondCalculation);
