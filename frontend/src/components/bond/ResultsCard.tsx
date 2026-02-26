import { IBondCalculation } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { PremiumDiscountBadge } from './PremiumDiscountBadge';
import { formatCurrency, formatPercentage } from '../../utils/format';

interface ResultsCardProps {
    result: IBondCalculation;
}

interface IMetric {
    label: string;
    value: string;
    highlight?: boolean;
}

export function ResultsCard({ result }: ResultsCardProps): JSX.Element {
    const { outputs } = result;

    const metrics: IMetric[] = [
        {
            label: 'Current Yield',
            value: formatPercentage(outputs.currentYield),
        },
        {
            label: 'Yield to Maturity',
            value: formatPercentage(outputs.ytm),
            highlight: true,
        },
        {
            label: 'Total Interest',
            value: formatCurrency(outputs.totalInterestEarned),
        },
    ];

    return (
        <Card className="animate-slide-in glow-border" id="results-card">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-emerald-500" />
                        Yield Analysis
                    </CardTitle>
                    <PremiumDiscountBadge
                        status={outputs.premiumOrDiscount}
                        amount={outputs.premiumOrDiscountAmount}
                    />
                </div>
            </CardHeader>
            <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                    {metrics.map((metric) => (
                        <div key={metric.label} className="text-center p-4 rounded-lg bg-navy-950/50">
                            <p className="metric-label mb-2">{metric.label}</p>
                            <p
                                className={
                                    metric.highlight === true
                                        ? 'metric-value text-gold-400'
                                        : 'metric-value text-white'
                                }
                            >
                                {metric.value}
                            </p>
                        </div>
                    ))}
                </div>

                <div className="mt-4 p-3 rounded-lg bg-navy-950/30 border border-navy-800/50">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                        <div>
                            <span className="text-navy-500">Face Value</span>
                            <p className="font-mono text-navy-200">
                                {formatCurrency(result.inputs.faceValue)}
                            </p>
                        </div>
                        <div>
                            <span className="text-navy-500">Coupon Rate</span>
                            <p className="font-mono text-navy-200">
                                {result.inputs.couponRate}%
                            </p>
                        </div>
                        <div>
                            <span className="text-navy-500">Market Price</span>
                            <p className="font-mono text-navy-200">
                                {formatCurrency(result.inputs.marketPrice)}
                            </p>
                        </div>
                        <div>
                            <span className="text-navy-500">Maturity</span>
                            <p className="font-mono text-navy-200">
                                {result.inputs.yearsToMaturity}Y
                            </p>
                        </div>
                    </div>
                </div>
            </CardContent>
        </Card>
    );
}
