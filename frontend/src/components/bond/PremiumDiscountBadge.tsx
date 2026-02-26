import { PremiumDiscountStatus } from '../../types';
import { cn } from '@/lib/utils';

interface PremiumDiscountBadgeProps {
    status: PremiumDiscountStatus;
    amount: number;
}

const BADGE_STYLES: Record<PremiumDiscountStatus, string> = {
    [PremiumDiscountStatus.PREMIUM]:
        'bg-gold-600/20 text-gold-400 border-gold-600/30',
    [PremiumDiscountStatus.DISCOUNT]:
        'bg-electric-600/20 text-electric-400 border-electric-600/30',
    [PremiumDiscountStatus.PAR]:
        'bg-navy-700/30 text-navy-300 border-navy-600/30',
};

const BADGE_LABELS: Record<PremiumDiscountStatus, string> = {
    [PremiumDiscountStatus.PREMIUM]: 'Premium',
    [PremiumDiscountStatus.DISCOUNT]: 'Discount',
    [PremiumDiscountStatus.PAR]: 'At Par',
};

export function PremiumDiscountBadge({
    status,
    amount,
}: PremiumDiscountBadgeProps): JSX.Element {
    return (
        <span
            className={cn(
                'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold border',
                BADGE_STYLES[status],
            )}
        >
            {BADGE_LABELS[status]}
            {status !== PremiumDiscountStatus.PAR && (
                <span className="font-mono">
                    ${amount.toFixed(2)}
                </span>
            )}
        </span>
    );
}
