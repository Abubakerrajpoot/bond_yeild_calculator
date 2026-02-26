import { useSessionContext } from '../../hooks/useSession';
import { Skeleton } from '../ui/skeleton';

export function SessionBanner(): JSX.Element {
    const { session, isLoading } = useSessionContext();

    if (isLoading) {
        return (
            <div className="flex items-center gap-3 px-4 py-2 bg-navy-900/50 rounded-lg border border-navy-800">
                <Skeleton className="h-3 w-3 rounded-full" />
                <Skeleton className="h-4 w-48" />
            </div>
        );
    }

    if (session === null) {
        return (
            <div className="flex items-center gap-3 px-4 py-2 bg-red-900/20 rounded-lg border border-red-800/30">
                <div className="h-3 w-3 rounded-full bg-red-500 animate-pulse" />
                <span className="text-sm text-red-400 font-medium">
                    Session unavailable
                </span>
            </div>
        );
    }

    return (
        <div className="flex items-center gap-3 px-4 py-2 bg-navy-900/50 rounded-lg border border-navy-800">
            <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-sm shadow-emerald-500/50" />
            <span className="text-sm text-navy-300">
                <span className="text-navy-500 font-mono text-xs">
                    {session.sessionId.slice(0, 8)}
                </span>
                <span className="mx-2 text-navy-700">|</span>
                <span className="text-emerald-400 font-medium">
                    {session.calculationCount}
                </span>{' '}
                calculations
            </span>
        </div>
    );
}
