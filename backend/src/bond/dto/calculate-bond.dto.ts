import { IsNumber, IsEnum, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { CouponFrequency } from '../interfaces/bond.interfaces';
import {
    MIN_FACE_VALUE,
    MAX_FACE_VALUE,
    MIN_COUPON_RATE,
    MAX_COUPON_RATE,
    MIN_YEARS_TO_MATURITY,
    MAX_YEARS_TO_MATURITY,
} from '../../common/constants/app.constants';

export class CalculateBondDto {
    @ApiProperty({ minimum: MIN_FACE_VALUE, maximum: MAX_FACE_VALUE })
    @IsNumber()
    @Min(MIN_FACE_VALUE)
    @Max(MAX_FACE_VALUE)
    faceValue!: number;

    @ApiProperty({ minimum: MIN_COUPON_RATE, maximum: MAX_COUPON_RATE })
    @IsNumber()
    @Min(MIN_COUPON_RATE)
    @Max(MAX_COUPON_RATE)
    couponRate!: number;

    @ApiProperty({ minimum: MIN_FACE_VALUE, maximum: MAX_FACE_VALUE })
    @IsNumber()
    @Min(MIN_FACE_VALUE)
    @Max(MAX_FACE_VALUE)
    marketPrice!: number;

    @ApiProperty({ minimum: MIN_YEARS_TO_MATURITY, maximum: MAX_YEARS_TO_MATURITY })
    @IsNumber()
    @Min(MIN_YEARS_TO_MATURITY)
    @Max(MAX_YEARS_TO_MATURITY)
    yearsToMaturity!: number;

    @ApiProperty({ enum: CouponFrequency })
    @IsEnum(CouponFrequency)
    couponFrequency!: CouponFrequency;
}
