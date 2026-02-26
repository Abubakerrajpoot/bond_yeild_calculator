import { ICashFlowPeriod } from '../../types';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { formatCurrency, formatDate } from '../../utils/format';

interface CashFlowTableProps {
    schedule: ICashFlowPeriod[];
}

const MAX_VISIBLE_ROWS = 20;

export function CashFlowTable({
    schedule,
}: CashFlowTableProps): JSX.Element {
    const displaySchedule = schedule.slice(0, MAX_VISIBLE_ROWS);
    const hasMore = schedule.length > MAX_VISIBLE_ROWS;

    return (
        <Card className="animate-slide-in" id="cash-flow-table">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-gold-500" />
                    Cash Flow Schedule
                    <span className="text-xs text-navy-500 font-normal ml-auto">
                        {schedule.length} periods
                    </span>
                </CardTitle>
            </CardHeader>
            <CardContent>
                <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                        <thead>
                            <tr className="border-b border-navy-700/50">
                                <th className="text-left py-3 px-2 text-navy-400 font-medium text-xs uppercase tracking-wider">
                                    Period
                                </th>
                                <th className="text-left py-3 px-2 text-navy-400 font-medium text-xs uppercase tracking-wider">
                                    Date
                                </th>
                                <th className="text-right py-3 px-2 text-navy-400 font-medium text-xs uppercase tracking-wider">
                                    Coupon
                                </th>
                                <th className="text-right py-3 px-2 text-navy-400 font-medium text-xs uppercase tracking-wider">
                                    Principal
                                </th>
                                <th className="text-right py-3 px-2 text-navy-400 font-medium text-xs uppercase tracking-wider">
                                    Cumulative Int.
                                </th>
                                <th className="text-right py-3 px-2 text-navy-400 font-medium text-xs uppercase tracking-wider">
                                    Remaining
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {displaySchedule.map((period) => (
                                <tr
                                    key={period.period}
                                    className="border-b border-navy-800/30 hover:bg-navy-800/30 transition-colors"
                                >
                                    <td className="py-2 px-2 font-mono text-navy-300">
                                        {period.period}
                                    </td>
                                    <td className="py-2 px-2 text-navy-300">
                                        {formatDate(period.paymentDate)}
                                    </td>
                                    <td className="py-2 px-2 text-right font-mono text-emerald-400">
                                        {formatCurrency(period.couponPayment)}
                                    </td>
                                    <td className="py-2 px-2 text-right font-mono text-navy-200">
                                        {period.principalRepayment > 0
                                            ? formatCurrency(period.principalRepayment)
                                            : '—'}
                                    </td>
                                    <td className="py-2 px-2 text-right font-mono text-electric-400">
                                        {formatCurrency(period.cumulativeInterest)}
                                    </td>
                                    <td className="py-2 px-2 text-right font-mono text-navy-300">
                                        {formatCurrency(period.remainingPrincipal)}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                {hasMore && (
                    <p className="text-center text-xs text-navy-500 mt-3 pt-3 border-t border-navy-800/30">
                        Showing first {MAX_VISIBLE_ROWS} of {schedule.length} periods
                    </p>
                )}
            </CardContent>
        </Card>
    );
}
