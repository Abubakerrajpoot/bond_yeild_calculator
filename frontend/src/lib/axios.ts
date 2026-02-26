import axios, { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { IApiSuccessResponse, IFrontendApiError } from '../types';

const SESSION_STORAGE_KEY = 'bond_calc_session_id';

function getSessionId(): string | null {
    return localStorage.getItem(SESSION_STORAGE_KEY);
}

export function setSessionId(id: string): void {
    localStorage.setItem(SESSION_STORAGE_KEY, id);
}

export function clearSessionId(): void {
    localStorage.removeItem(SESSION_STORAGE_KEY);
}

export function getStoredSessionId(): string | null {
    return getSessionId();
}

const api = axios.create({
    baseURL: '/api',
    headers: { 'Content-Type': 'application/json' },
    timeout: 15000,
});

api.interceptors.request.use((config: InternalAxiosRequestConfig) => {
    const sessionId = getSessionId();
    if (sessionId !== null) {
        config.headers.set('x-session-id', sessionId);
    }
    return config;
});

api.interceptors.response.use(
    (response) => {
        const wrapped = response.data as IApiSuccessResponse<unknown>;
        if (wrapped.status === 'success') {
            response.data = wrapped.data;
        }
        return response;
    },
    (error: AxiosError<IFrontendApiError>) => {
        if (error.response?.data !== undefined) {
            const apiError = error.response.data;
            return Promise.reject(apiError);
        }
        const fallbackError: IFrontendApiError = {
            status: 'error',
            statusCode: error.response?.status ?? 500,
            errorCode: 'NETWORK_ERROR',
            message: error.message ?? 'Network error',
            timestamp: new Date().toISOString(),
            path: error.config?.url ?? '',
        };
        return Promise.reject(fallbackError);
    },
);

export default api;
