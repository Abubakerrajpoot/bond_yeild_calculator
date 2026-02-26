export enum CouponFrequency {
    ANNUAL = 'annual',
    SEMIANNUAL = 'semiannual',
}

export enum PremiumDiscountStatus {
    PREMIUM = 'premium',
    DISCOUNT = 'discount',
    PAR = 'par',
}

export enum BondErrorCode {
    CALCULATION_FAILED = 'BOND_CALCULATION_ERROR',
    NOT_FOUND = 'BOND_NOT_FOUND',
    VALIDATION_FAILED = 'BOND_VALIDATION_ERROR',
}

export interface ICashFlowPeriod {
    period: number;
    paymentDate: string;
    couponPayment: number;
    principalRepayment: number;
    cumulativeInterest: number;
    remainingPrincipal: number;
}

export interface IBondInputs {
    faceValue: number;
    couponRate: number;
    marketPrice: number;
    yearsToMaturity: number;
    couponFrequency: CouponFrequency;
}

export interface IBondOutputs {
    currentYield: number;
    ytm: number;
    totalInterestEarned: number;
    premiumOrDiscount: PremiumDiscountStatus;
    premiumOrDiscountAmount: number;
}

export interface IBondCalculationResult extends IBondOutputs {
    cashFlowSchedule: ICashFlowPeriod[];
}

export interface IBondCalculation {
    _id: string;
    sessionId: string;
    inputs: IBondInputs;
    outputs: IBondOutputs;
    cashFlowSchedule: ICashFlowPeriod[];
    createdAt: Date;
    updatedAt: Date;
}
