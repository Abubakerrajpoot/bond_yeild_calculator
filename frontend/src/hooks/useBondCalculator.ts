import { useState, useCallback } from 'react';
import {
    IBondCalculation,
    IBondFormInputs,
    IFrontendApiError,
} from '../types';
import { bondService } from '../services/api';
import { useSessionContext } from './useSession';

interface IBondCalculatorState {
    result: IBondCalculation | null;
    isCalculating: boolean;
    error: string | null;
}

interface IBondCalculatorReturn extends IBondCalculatorState {
    calculate: (inputs: IBondFormInputs) => Promise<void>;
    clearResult: () => void;
}

export function useBondCalculator(): IBondCalculatorReturn {
    const { refreshSession } = useSessionContext();

    const [state, setState] = useState<IBondCalculatorState>({
        result: null,
        isCalculating: false,
        error: null,
    });

    const calculate = useCallback(async (inputs: IBondFormInputs): Promise<void> => {
        try {
            setState({ result: null, isCalculating: true, error: null });
            const result = await bondService.calculate(inputs);
            setState({ result, isCalculating: false, error: null });
            void refreshSession();
        } catch (err) {
            const apiError = err as IFrontendApiError;
            setState({
                result: null,
                isCalculating: false,
                error: apiError.message ?? 'Calculation failed',
            });
        }
    }, [refreshSession]);

    const clearResult = useCallback((): void => {
        setState({ result: null, isCalculating: false, error: null });
    }, []);

    return { ...state, calculate, clearResult };
}
