import { ApiProperty } from '@nestjs/swagger';
import {
    IBondOutputs,
    ICashFlowPeriod,
    PremiumDiscountStatus,
} from '../interfaces/bond.interfaces';

export class BondResponseDto implements IBondOutputs {
    @ApiProperty()
    currentYield!: number;

    @ApiProperty()
    ytm!: number;

    @ApiProperty()
    totalInterestEarned!: number;

    @ApiProperty({ enum: PremiumDiscountStatus })
    premiumOrDiscount!: PremiumDiscountStatus;

    @ApiProperty()
    premiumOrDiscountAmount!: number;

    @ApiProperty({ type: 'array' })
    cashFlowSchedule!: ICashFlowPeriod[];
}
