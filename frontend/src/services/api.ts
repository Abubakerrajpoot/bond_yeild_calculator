import api from '../lib/axios';
import {
    ISessionContext,
    IBondCalculation,
    IBondFormInputs,
    IPaginatedResult,
} from '../types';

export const sessionService = {
    create: async (fingerprint?: string): Promise<ISessionContext> => {
        const response = await api.post<ISessionContext>('/session', {
            fingerprint,
        });
        return response.data;
    },

    getMe: async (): Promise<ISessionContext> => {
        const response = await api.get<ISessionContext>('/session/me');
        return response.data;
    },

    deactivate: async (): Promise<void> => {
        await api.delete('/session');
    },
};

export const bondService = {
    calculate: async (
        inputs: IBondFormInputs,
    ): Promise<IBondCalculation> => {
        const response = await api.post<IBondCalculation>(
            '/bond/calculate',
            inputs,
        );
        return response.data;
    },

    getHistory: async (
        page: number,
        pageSize: number,
    ): Promise<IPaginatedResult<IBondCalculation>> => {
        const response = await api.get<IPaginatedResult<IBondCalculation>>(
            '/bond/history',
            { params: { page, pageSize } },
        );
        return response.data;
    },

    getById: async (id: string): Promise<IBondCalculation> => {
        const response = await api.get<IBondCalculation>(
            `/bond/history/${id}`,
        );
        return response.data;
    },
};
