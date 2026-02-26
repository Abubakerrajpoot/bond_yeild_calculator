export enum CouponFrequency {
    ANNUAL = 'annual',
    SEMIANNUAL = 'semiannual',
}

export enum PremiumDiscountStatus {
    PREMIUM = 'premium',
    DISCOUNT = 'discount',
    PAR = 'par',
}

export interface ICashFlowPeriod {
    period: number;
    paymentDate: string;
    couponPayment: number;
    principalRepayment: number;
    cumulativeInterest: number;
    remainingPrincipal: number;
}

export interface IBondFormInputs {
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

export interface IBondCalculation {
    _id: string;
    sessionId: string;
    inputs: IBondFormInputs;
    outputs: IBondOutputs;
    cashFlowSchedule: ICashFlowPeriod[];
    createdAt: string;
    updatedAt: string;
}

export interface ISessionContext {
    sessionId: string;
    expiresAt: string;
    calculationCount: number;
    isNew: boolean;
}

export interface IPaginationMeta {
    total: number;
    page: number;
    pageSize: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
}

export interface IPaginatedResult<TData> {
    data: TData[];
    meta: IPaginationMeta;
}

export interface IApiSuccessResponse<TData> {
    status: 'success';
    statusCode: number;
    data: TData;
    timestamp: string;
}

export interface IFrontendApiError {
    status: 'error';
    statusCode: number;
    errorCode: string;
    message: string;
    errors?: IFieldError[];
    timestamp: string;
    path: string;
}

export interface IFieldError {
    field: string;
    message: string;
    value: unknown;
}
