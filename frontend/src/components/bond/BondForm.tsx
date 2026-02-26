import { useFormValidation } from '../../hooks/useFormValidation';
import { CouponFrequency, type IBondFormInputs } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Button } from '../ui/button';

interface BondFormProps {
    onSubmit: (inputs: IBondFormInputs) => void;
    isCalculating: boolean;
    apiError: string | null;
}

export function BondForm({
    onSubmit,
    isCalculating,
    apiError,
}: BondFormProps): JSX.Element {
    const { values, errors, setField, validate, reset } = useFormValidation();

    const handleSubmit = (e: React.FormEvent): void => {
        e.preventDefault();
        const validated = validate();
        if (validated !== null) {
            onSubmit(validated);
        }
    };

    const handleNumberChange = (
        field: keyof IBondFormInputs,
        rawValue: string,
    ): void => {
        const parsed = parseFloat(rawValue);
        if (!isNaN(parsed)) {
            setField(field, parsed);
        } else if (rawValue === '') {
            setField(field, 0);
        }
    };

    return (
        <Card className="animate-slide-in">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-electric-500" />
                    Bond Parameters
                </CardTitle>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleSubmit} className="space-y-5" id="bond-form">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="faceValue">Face Value ($)</Label>
                            <Input
                                id="faceValue"
                                type="number"
                                step="0.01"
                                value={values.faceValue || ''}
                                onChange={(e) =>
                                    handleNumberChange('faceValue', e.target.value)
                                }
                                error={errors.faceValue}
                                placeholder="1000"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="couponRate">Coupon Rate (%)</Label>
                            <Input
                                id="couponRate"
                                type="number"
                                step="0.01"
                                value={values.couponRate || ''}
                                onChange={(e) =>
                                    handleNumberChange('couponRate', e.target.value)
                                }
                                error={errors.couponRate}
                                placeholder="5.00"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="marketPrice">Market Price ($)</Label>
                            <Input
                                id="marketPrice"
                                type="number"
                                step="0.01"
                                value={values.marketPrice || ''}
                                onChange={(e) =>
                                    handleNumberChange('marketPrice', e.target.value)
                                }
                                error={errors.marketPrice}
                                placeholder="950"
                            />
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="yearsToMaturity">Years to Maturity</Label>
                            <Input
                                id="yearsToMaturity"
                                type="number"
                                step="0.1"
                                value={values.yearsToMaturity || ''}
                                onChange={(e) =>
                                    handleNumberChange('yearsToMaturity', e.target.value)
                                }
                                error={errors.yearsToMaturity}
                                placeholder="10"
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="couponFrequency">Coupon Frequency</Label>
                        <select
                            id="couponFrequency"
                            value={values.couponFrequency}
                            onChange={(e) =>
                                setField(
                                    'couponFrequency',
                                    e.target.value as CouponFrequency,
                                )
                            }
                            className="flex h-10 w-full rounded-lg border border-navy-700 bg-navy-900/50 px-3 py-2 text-sm text-navy-100 font-mono transition-all duration-200 hover:border-navy-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 focus-visible:ring-offset-1 focus-visible:ring-offset-navy-950"
                        >
                            <option value={CouponFrequency.SEMIANNUAL}>
                                Semi-Annual
                            </option>
                            <option value={CouponFrequency.ANNUAL}>Annual</option>
                        </select>
                        {errors.couponFrequency !== undefined && (
                            <p className="mt-1.5 text-xs text-red-400 font-medium">
                                {errors.couponFrequency}
                            </p>
                        )}
                    </div>

                    {apiError !== null && (
                        <div
                            className="p-3 rounded-lg bg-red-900/20 border border-red-800/30 text-sm text-red-400"
                            role="alert"
                            id="api-error-alert"
                        >
                            {apiError}
                        </div>
                    )}

                    <div className="flex gap-3 pt-2">
                        <Button
                            type="submit"
                            variant="gold"
                            size="lg"
                            disabled={isCalculating}
                            className="flex-1"
                            id="calculate-button"
                        >
                            {isCalculating ? (
                                <span className="flex items-center gap-2">
                                    <span className="h-4 w-4 rounded-full border-2 border-navy-950 border-t-transparent animate-spin" />
                                    Calculating...
                                </span>
                            ) : (
                                'Calculate Yield'
                            )}
                        </Button>
                        <Button
                            type="button"
                            variant="secondary"
                            size="lg"
                            onClick={reset}
                            disabled={isCalculating}
                            id="reset-button"
                        >
                            Reset
                        </Button>
                    </div>
                </form>
            </CardContent>
        </Card>
    );
}
