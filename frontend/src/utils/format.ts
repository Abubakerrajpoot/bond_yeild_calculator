const PERCENTAGE_MULTIPLIER = 100;
const DECIMAL_PLACES = 2;
const CURRENCY_DECIMAL_PLACES = 2;

export function formatCurrency(value: number): string {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: CURRENCY_DECIMAL_PLACES,
        maximumFractionDigits: CURRENCY_DECIMAL_PLACES,
    }).format(value);
}

export function formatPercentage(value: number): string {
    return `${(value * PERCENTAGE_MULTIPLIER).toFixed(DECIMAL_PLACES)}%`;
}

export function formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US', {
        minimumFractionDigits: DECIMAL_PLACES,
        maximumFractionDigits: DECIMAL_PLACES,
    }).format(value);
}

export function formatDate(isoString: string): string {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    }).format(new Date(isoString));
}

export function formatDateTime(isoString: string): string {
    return new Intl.DateTimeFormat('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    }).format(new Date(isoString));
}
