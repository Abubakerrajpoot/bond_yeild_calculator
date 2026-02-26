import { z } from 'zod';
import { CouponFrequency } from '../types';

const MIN_FACE_VALUE = 1;
const MAX_FACE_VALUE = 10_000_000;
const MIN_COUPON_RATE = 0;
const MAX_COUPON_RATE = 100;
const MIN_YEARS_TO_MATURITY = 0.1;
const MAX_YEARS_TO_MATURITY = 100;

export const bondFormSchema = z.object({
    faceValue: z
        .number({ invalid_type_error: 'Face value must be a number' })
        .min(MIN_FACE_VALUE, `Minimum face value is $${MIN_FACE_VALUE}`)
        .max(MAX_FACE_VALUE, `Maximum face value is $${MAX_FACE_VALUE.toLocaleString()}`),
    couponRate: z
        .number({ invalid_type_error: 'Coupon rate must be a number' })
        .min(MIN_COUPON_RATE, `Minimum coupon rate is ${MIN_COUPON_RATE}%`)
        .max(MAX_COUPON_RATE, `Maximum coupon rate is ${MAX_COUPON_RATE}%`),
    marketPrice: z
        .number({ invalid_type_error: 'Market price must be a number' })
        .min(MIN_FACE_VALUE, `Minimum market price is $${MIN_FACE_VALUE}`)
        .max(MAX_FACE_VALUE, `Maximum market price is $${MAX_FACE_VALUE.toLocaleString()}`),
    yearsToMaturity: z
        .number({ invalid_type_error: 'Years to maturity must be a number' })
        .min(MIN_YEARS_TO_MATURITY, `Minimum is ${MIN_YEARS_TO_MATURITY} years`)
        .max(MAX_YEARS_TO_MATURITY, `Maximum is ${MAX_YEARS_TO_MATURITY} years`),
    couponFrequency: z.nativeEnum(CouponFrequency, {
        errorMap: () => ({ message: 'Please select a coupon frequency' }),
    }),
});

export type BondFormSchema = z.infer<typeof bondFormSchema>;
