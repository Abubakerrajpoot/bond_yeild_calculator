import { useState, useCallback, useEffect } from 'react';
import {
    IBondCalculation,
    IPaginationMeta,
    IFrontendApiError,
} from '../types';
import { bondService } from '../services/api';

import { useSessionContext } from './useSession';

const DEFAULT_PAGE = 1;
const DEFAULT_PAGE_SIZE = 5;

interface IBondHistoryState {
    calculations: IBondCalculation[];
    meta: IPaginationMeta | null;
    isLoading: boolean;
    error: string | null;
}

interface IBondHistoryReturn extends IBondHistoryState {
    fetchHistory: (page?: number, pageSize?: number) => Promise<void>;
    goToPage: (page: number) => void;
}

const ERROR_MAP: Record<string, string> = {
    'x-session-id header is required': 'History not available',
    'Session not found': 'Session expired. Please refresh.',
    'Unauthorized': 'Please sign in to view history',
};

function mapErrorMessage(message: string): string {
    return ERROR_MAP[message] ?? message;
}

export function useBondHistory(): IBondHistoryReturn {
    const { session, isLoading: isSessionLoading } = useSessionContext();
    const [state, setState] = useState<IBondHistoryState>({
        calculations: [],
        meta: null,
        isLoading: false,
        error: null,
    });

    const fetchHistory = useCallback(
        async (
            page: number = DEFAULT_PAGE,
            pageSize: number = DEFAULT_PAGE_SIZE,
        ): Promise<void> => {
            try {
                setState((prev: IBondHistoryState) => ({ ...prev, isLoading: true, error: null }));
                const result = await bondService.getHistory(page, pageSize);
                setState({
                    calculations: result.data,
                    meta: result.meta,
                    isLoading: false,
                    error: null,
                });
            } catch (err) {
                const apiError = err as IFrontendApiError;
                setState((prev: IBondHistoryState) => ({
                    ...prev,
                    isLoading: false,
                    error: mapErrorMessage(apiError.message ?? 'Failed to load history'),
                }));
            }
        },
        [],
    );

    const goToPage = useCallback(
        (page: number): void => {
            void fetchHistory(page, state.meta?.pageSize ?? DEFAULT_PAGE_SIZE);
        },
        [fetchHistory, state.meta],
    );

    useEffect(() => {
        if (!isSessionLoading && session !== null) {
            void fetchHistory();
        }
    }, [fetchHistory, isSessionLoading, session]);

    return { ...state, fetchHistory, goToPage };
}
