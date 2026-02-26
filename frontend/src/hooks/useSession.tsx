import {
    createContext,
    useContext,
    useState,
    useEffect,
    useCallback,
    type ReactNode,
} from 'react';
import { ISessionContext, IFrontendApiError } from '../types';
import { sessionService } from '../services/api';
import { setSessionId, clearSessionId, getStoredSessionId } from '../lib/axios';

const SESSION_ERROR_CODES = new Set([
    'SESSION_NOT_FOUND',
    'SESSION_INACTIVE',
    'SESSION_EXPIRED',
    'SESSION_MISSING',
]);

interface ISessionState {
    session: ISessionContext | null;
    isLoading: boolean;
    error: string | null;
}

interface ISessionContextValue extends ISessionState {
    refreshSession: () => Promise<void>;
}

const SessionContext = createContext<ISessionContextValue | null>(null);

export function useSessionContext(): ISessionContextValue {
    const ctx = useContext(SessionContext);
    if (ctx === null) {
        throw new Error('useSessionContext must be used within SessionProvider');
    }
    return ctx;
}

function isSessionRecoverableError(error: unknown): boolean {
    const apiError = error as IFrontendApiError;
    return SESSION_ERROR_CODES.has(apiError.errorCode ?? '');
}

interface SessionProviderProps {
    children: ReactNode;
}

export function SessionProvider({ children }: SessionProviderProps): JSX.Element {
    const [state, setState] = useState<ISessionState>({
        session: null,
        isLoading: true,
        error: null,
    });

    const createNewSession = useCallback(async (): Promise<void> => {
        try {
            setState((prev) => ({ ...prev, isLoading: true, error: null }));
            const ctx = await sessionService.create();
            setSessionId(ctx.sessionId);
            setState({ session: ctx, isLoading: false, error: null });
        } catch (err) {
            const apiError = err as IFrontendApiError;
            setState({
                session: null,
                isLoading: false,
                error: apiError.message ?? 'Failed to create session',
            });
        }
    }, []);

    const refreshSession = useCallback(async (): Promise<void> => {
        const existingId = getStoredSessionId();

        if (existingId === null) {
            await createNewSession();
            return;
        }

        try {
            setState((prev) => ({ ...prev, isLoading: true, error: null }));
            const ctx = await sessionService.getMe();
            setState({ session: ctx, isLoading: false, error: null });
        } catch (err) {
            if (isSessionRecoverableError(err)) {
                clearSessionId();
                await createNewSession();
                return;
            }
            const apiError = err as IFrontendApiError;
            setState({
                session: null,
                isLoading: false,
                error: apiError.message ?? 'Failed to refresh session',
            });
        }
    }, [createNewSession]);

    useEffect(() => {
        void refreshSession();
    }, [refreshSession]);

    return (
        <SessionContext.Provider
            value={{ ...state, refreshSession }}
        >
            {children}
        </SessionContext.Provider>
    );
}
