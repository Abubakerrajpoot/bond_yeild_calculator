import * as React from 'react';
import { cn } from '@/lib/utils';

export interface InputProps
    extends React.InputHTMLAttributes<HTMLInputElement> {
    error?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ className, type, error, ...props }, ref) => {
        return (
            <div className="w-full">
                <input
                    type={type}
                    className={cn(
                        'flex h-10 w-full rounded-lg border bg-navy-900/50 px-3 py-2 text-sm text-navy-100 font-mono transition-all duration-200',
                        'placeholder:text-navy-500',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-500 focus-visible:ring-offset-1 focus-visible:ring-offset-navy-950',
                        'disabled:cursor-not-allowed disabled:opacity-50',
                        error !== undefined
                            ? 'border-red-500/50 focus-visible:ring-red-500'
                            : 'border-navy-700 hover:border-navy-500',
                        className,
                    )}
                    ref={ref}
                    {...props}
                />
                {error !== undefined && (
                    <p className="mt-1.5 text-xs text-red-400 font-medium">{error}</p>
                )}
            </div>
        );
    },
);
Input.displayName = 'Input';

export { Input };
