import { useBondHistory } from '../../hooks/useBondHistory';
import { Card, CardHeader, CardTitle, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Skeleton } from '../ui/skeleton';
import { PremiumDiscountBadge } from './PremiumDiscountBadge';
import { formatCurrency, formatPercentage, formatDateTime } from '../../utils/format';

import { useSessionContext } from '../../hooks/useSession';

export function HistoryList(): JSX.Element {
    const { session, isLoading: isSessionLoading } = useSessionContext();
    const { calculations, meta, isLoading, error, goToPage } =
        useBondHistory();

    const showLoading = isLoading || isSessionLoading;

    return (
        <Card className="animate-fade-in" id="history-list">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-electric-500" />
                    Calculation History
                    {meta !== null && (
                        <span className="text-xs text-navy-500 font-normal ml-auto">
                            {meta.total} total
                        </span>
                    )}
                </CardTitle>
            </CardHeader>
            <CardContent>
                {showLoading && (
                    <div className="space-y-3">
                        {Array.from({ length: 3 }).map((_, i) => (
                            <Skeleton key={`skel-${i}`} className="h-20 w-full rounded-lg" />
                        ))}
                    </div>
                )}

                {error !== null && !showLoading && (
                    <p className="text-sm text-red-400 text-center py-8">{error}</p>
                )}

                {!showLoading && error === null && calculations.length === 0 && (
                    <div className="text-center py-8">
                        <p className="text-navy-500 text-sm">
                            {session === null
                                ? 'Session unavailable. Please refresh.'
                                : 'No calculations yet. Enter bond parameters above to get started.'}
                        </p>
                    </div>
                )}

                {!isLoading && calculations.length > 0 && (
                    <div className="space-y-3">
                        {calculations.map((calc) => (
                            <div
                                key={calc._id}
                                className="p-4 rounded-lg bg-navy-950/50 border border-navy-800/30 hover:border-navy-700/50 transition-all"
                            >
                                <div className="flex items-start justify-between mb-2">
                                    <div className="flex items-center gap-2">
                                        <span className="text-xs text-navy-500 font-mono">
                                            {formatDateTime(calc.createdAt)}
                                        </span>
                                        <PremiumDiscountBadge
                                            status={calc.outputs.premiumOrDiscount}
                                            amount={calc.outputs.premiumOrDiscountAmount}
                                        />
                                    </div>
                                </div>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-sm">
                                    <div>
                                        <span className="text-navy-500">Face Value</span>
                                        <p className="font-mono text-navy-200">
                                            {formatCurrency(calc.inputs.faceValue)}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-navy-500">Market Price</span>
                                        <p className="font-mono text-navy-200">
                                            {formatCurrency(calc.inputs.marketPrice)}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-navy-500">YTM</span>
                                        <p className="font-mono text-gold-400 font-semibold">
                                            {formatPercentage(calc.outputs.ytm)}
                                        </p>
                                    </div>
                                    <div>
                                        <span className="text-navy-500">Current Yield</span>
                                        <p className="font-mono text-navy-200">
                                            {formatPercentage(calc.outputs.currentYield)}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {meta !== null && meta.totalPages > 1 && (
                    <div className="flex items-center justify-center gap-2 mt-4 pt-4 border-t border-navy-800/30">
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => goToPage(meta.page - 1)}
                            disabled={!meta.hasPrev}
                        >
                            Previous
                        </Button>
                        <span className="text-xs text-navy-400 font-mono px-3">
                            {meta.page} / {meta.totalPages}
                        </span>
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => goToPage(meta.page + 1)}
                            disabled={!meta.hasNext}
                        >
                            Next
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
