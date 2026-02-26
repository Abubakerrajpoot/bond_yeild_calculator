import { Injectable, Logger } from '@nestjs/common';
import { BondRepository } from './bond.repository';
import { CalculateBondDto } from './dto/calculate-bond.dto';
import {
    IBondCalculation,
    IBondCalculationResult,
    IBondOutputs,
    ICashFlowPeriod,
    CouponFrequency,
    PremiumDiscountStatus,
} from './interfaces/bond.interfaces';
import { IPaginatedResult } from '../common/pagination/paginated-result.interface';
import { BondCalculationException } from './exceptions/bond.exceptions';
import { BondNotFoundException } from './exceptions/bond.exceptions';
import {
    MAX_YTM_ITERATIONS,
    CONVERGENCE_THRESHOLD,
    MONTHS_PER_YEAR,
    PERCENTAGE_DIVISOR,
} from '../common/constants/app.constants';

const SEMIANNUAL_PERIODS = 2;
const ANNUAL_PERIODS = 1;

@Injectable()
export class BondService {
    private readonly logger = new Logger(BondService.name);

    constructor(private readonly repository: BondRepository) { }

    private computeCurrentYield(
        faceValue: number,
        couponRate: number,
        marketPrice: number,
    ): number {
        return (faceValue * couponRate / PERCENTAGE_DIVISOR) / marketPrice;
    }

    private getPeriodsPerYear(frequency: CouponFrequency): number {
        return frequency === CouponFrequency.SEMIANNUAL
            ? SEMIANNUAL_PERIODS
            : ANNUAL_PERIODS;
    }

    private computeInitialGuess(
        couponPayment: number,
        faceValue: number,
        marketPrice: number,
        totalPeriods: number,
    ): number {
        const numerator =
            couponPayment + (faceValue - marketPrice) / totalPeriods;
        const denominator = (faceValue + marketPrice) / 2;
        return numerator / denominator;
    }

    private computeBondPrice(
        rate: number,
        couponPayment: number,
        faceValue: number,
        totalPeriods: number,
    ): number {
        let price = 0;
        for (let t = 1; t <= totalPeriods; t++) {
            price += couponPayment / Math.pow(1 + rate, t);
        }
        price += faceValue / Math.pow(1 + rate, totalPeriods);
        return price;
    }

    private computeBondPriceDerivative(
        rate: number,
        couponPayment: number,
        faceValue: number,
        totalPeriods: number,
    ): number {
        let dPrice = 0;
        for (let t = 1; t <= totalPeriods; t++) {
            dPrice += (-t * couponPayment) / Math.pow(1 + rate, t + 1);
        }
        dPrice +=
            (-totalPeriods * faceValue) / Math.pow(1 + rate, totalPeriods + 1);
        return dPrice;
    }

    private computeYTM(
        faceValue: number,
        couponRate: number,
        marketPrice: number,
        yearsToMaturity: number,
        frequency: CouponFrequency,
    ): number {
        const periodsPerYear = this.getPeriodsPerYear(frequency);
        const totalPeriods = yearsToMaturity * periodsPerYear;
        const couponPayment =
            (faceValue * couponRate / PERCENTAGE_DIVISOR) / periodsPerYear;

        let rate = this.computeInitialGuess(
            couponPayment,
            faceValue,
            marketPrice,
            totalPeriods,
        );

        for (let i = 0; i < MAX_YTM_ITERATIONS; i++) {
            const price = this.computeBondPrice(
                rate,
                couponPayment,
                faceValue,
                totalPeriods,
            );
            const dPrice = this.computeBondPriceDerivative(
                rate,
                couponPayment,
                faceValue,
                totalPeriods,
            );
            const delta = (price - marketPrice) / dPrice;
            rate = rate - delta;

            if (Math.abs(delta) < CONVERGENCE_THRESHOLD) {
                return rate * periodsPerYear;
            }
        }

        this.logger.warn('YTM did not converge after max iterations');
        throw new BondCalculationException(
            'YTM did not converge after max iterations',
        );
    }

    private addMonths(date: Date, months: number): Date {
        const result = new Date(date.getTime());
        result.setMonth(result.getMonth() + months);
        return result;
    }

    private buildCashFlowSchedule(
        faceValue: number,
        couponPayment: number,
        totalPeriods: number,
        periodsPerYear: number,
    ): ICashFlowPeriod[] {
        const monthsPerPeriod = MONTHS_PER_YEAR / periodsPerYear;
        const baseDate = new Date();
        const schedule: ICashFlowPeriod[] = [];

        for (let t = 1; t <= totalPeriods; t++) {
            const isLastPeriod = t === totalPeriods;
            const paymentDate = this.addMonths(
                baseDate,
                t * monthsPerPeriod,
            );

            schedule.push({
                period: t,
                paymentDate: paymentDate.toISOString(),
                couponPayment,
                principalRepayment: isLastPeriod ? faceValue : 0,
                cumulativeInterest: couponPayment * t,
                remainingPrincipal: isLastPeriod ? 0 : faceValue,
            });
        }

        return schedule;
    }

    private determinePremiumDiscount(
        marketPrice: number,
        faceValue: number,
    ): PremiumDiscountStatus {
        if (marketPrice > faceValue) {
            return PremiumDiscountStatus.PREMIUM;
        }
        if (marketPrice < faceValue) {
            return PremiumDiscountStatus.DISCOUNT;
        }
        return PremiumDiscountStatus.PAR;
    }

    calculateBond(dto: CalculateBondDto): IBondCalculationResult {
        const periodsPerYear = this.getPeriodsPerYear(dto.couponFrequency);
        const totalPeriods = dto.yearsToMaturity * periodsPerYear;
        const couponPayment =
            (dto.faceValue * dto.couponRate / PERCENTAGE_DIVISOR) / periodsPerYear;

        const currentYield = this.computeCurrentYield(
            dto.faceValue,
            dto.couponRate,
            dto.marketPrice,
        );

        const ytm = this.computeYTM(
            dto.faceValue,
            dto.couponRate,
            dto.marketPrice,
            dto.yearsToMaturity,
            dto.couponFrequency,
        );

        const cashFlowSchedule = this.buildCashFlowSchedule(
            dto.faceValue,
            couponPayment,
            totalPeriods,
            periodsPerYear,
        );

        const totalInterestEarned = cashFlowSchedule.reduce(
            (sum: number, period: ICashFlowPeriod): number =>
                sum + period.couponPayment,
            0,
        );

        const premiumOrDiscount = this.determinePremiumDiscount(
            dto.marketPrice,
            dto.faceValue,
        );

        const premiumOrDiscountAmount = Math.abs(
            dto.marketPrice - dto.faceValue,
        );

        return {
            currentYield,
            ytm,
            totalInterestEarned,
            premiumOrDiscount,
            premiumOrDiscountAmount,
            cashFlowSchedule,
        };
    }

    async saveCalculation(
        sessionId: string,
        dto: CalculateBondDto,
        result: IBondCalculationResult,
    ): Promise<IBondCalculation> {
        const { cashFlowSchedule, ...outputs } = result;
        return this.repository.save({
            sessionId,
            inputs: {
                faceValue: dto.faceValue,
                couponRate: dto.couponRate,
                marketPrice: dto.marketPrice,
                yearsToMaturity: dto.yearsToMaturity,
                couponFrequency: dto.couponFrequency,
            },
            outputs: outputs as IBondOutputs,
            cashFlowSchedule,
        });
    }

    async getHistory(
        sessionId: string,
        page: number,
        pageSize: number,
    ): Promise<IPaginatedResult<IBondCalculation>> {
        const [data, total] = await this.repository.findAll(
            sessionId,
            page,
            pageSize,
        );
        const totalPages = Math.ceil(total / pageSize);

        return {
            data,
            meta: {
                total,
                page,
                pageSize,
                totalPages,
                hasNext: page < totalPages,
                hasPrev: page > 1,
            },
        };
    }

    async getById(
        sessionId: string,
        id: string,
    ): Promise<IBondCalculation> {
        const result = await this.repository.findById(sessionId, id);

        if (result === null) {
            throw new BondNotFoundException(id);
        }

        return result;
    }
}
