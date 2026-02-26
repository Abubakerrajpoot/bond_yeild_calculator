import { cn } from '@/lib/utils';

interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
    className?: string;
}

function Skeleton({ className, ...props }: SkeletonProps): JSX.Element {
    return (
        <div
            className={cn(
                'animate-pulse rounded-md bg-navy-800/50',
                className,
            )}
            {...props}
        />
    );
}

export { Skeleton };
