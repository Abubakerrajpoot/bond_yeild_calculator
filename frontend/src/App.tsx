import { SessionProvider } from './hooks/useSession';
import { SessionBanner } from './components/bond/SessionBanner';
import { BondForm } from './components/bond/BondForm';
import { ResultsCard } from './components/bond/ResultsCard';
import { CashFlowTable } from './components/bond/CashFlowTable';
import { HistoryList } from './components/bond/HistoryList';
import { useBondCalculator } from './hooks/useBondCalculator';
import type { IBondFormInputs } from './types';

function BondCalculatorApp(): JSX.Element {
    const { result, isCalculating, error, calculate } = useBondCalculator();

    const handleSubmit = (inputs: IBondFormInputs): void => {
        void calculate(inputs);
    };

    return (
        <div className="min-h-screen bg-navy-950">
            {/* Header */}
            <header className="border-b border-navy-800/50 bg-navy-950/80 backdrop-blur-xl sticky top-0 z-50">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-electric-500 to-electric-600 flex items-center justify-center shadow-lg shadow-electric-500/20">
                            <span className="text-white font-bold text-sm">BY</span>
                        </div>
                        <div>
                            <h1 className="text-lg font-semibold text-white tracking-tight">
                                Bond Yield Calculator
                            </h1>
                            <p className="text-xs text-navy-500">
                                Professional yield analysis tool
                            </p>
                        </div>
                    </div>
                    <SessionBanner />
                </div>
            </header>

            {/* Main Content */}
            <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
                {/* Calculator Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    <BondForm
                        onSubmit={handleSubmit}
                        isCalculating={isCalculating}
                        apiError={error}
                    />

                    {result !== null && (
                        <div className="space-y-6">
                            <ResultsCard result={result} />
                        </div>
                    )}

                    {result === null && !isCalculating && (
                        <div className="flex items-center justify-center">
                            <div className="text-center p-12 glass-card max-w-sm">
                                <div className="h-16 w-16 mx-auto mb-4 rounded-2xl bg-navy-800/50 flex items-center justify-center">
                                    <span className="text-3xl">📊</span>
                                </div>
                                <h3 className="text-lg font-medium text-navy-300 mb-2">
                                    No Results Yet
                                </h3>
                                <p className="text-sm text-navy-500">
                                    Enter bond parameters and click Calculate to see yield
                                    analysis, cash flow schedules, and premium/discount status.
                                </p>
                            </div>
                        </div>
                    )}
                </div>

                {/* Cash Flow Table */}
                {result !== null && result.cashFlowSchedule.length > 0 && (
                    <CashFlowTable schedule={result.cashFlowSchedule} />
                )}

                {/* History */}
                <HistoryList />
            </main>

            {/* Footer */}
            <footer className="border-t border-navy-800/50 mt-16">
                <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 text-center">
                    <p className="text-xs text-navy-600">
                        Bond Yield Calculator — For educational and analysis purposes
                    </p>
                </div>
            </footer>
        </div>
    );
}

export default function App(): JSX.Element {
    return (
        <SessionProvider>
            <BondCalculatorApp />
        </SessionProvider>
    );
}
