import { useState, useCallback } from 'react';
import { bondFormSchema } from '../utils/validation';
import { CouponFrequency, type IBondFormInputs } from '../types';

interface IFieldErrors {
    faceValue?: string;
    couponRate?: string;
    marketPrice?: string;
    yearsToMaturity?: string;
    couponFrequency?: string;
}

interface IFormState {
    values: IBondFormInputs;
    errors: IFieldErrors;
    isValid: boolean;
}

interface IFormReturn extends IFormState {
    setField: (field: keyof IBondFormInputs, value: number | string) => void;
    validate: () => IBondFormInputs | null;
    reset: () => void;
}

const INITIAL_VALUES: IBondFormInputs = {
    faceValue: 1000,
    couponRate: 5,
    marketPrice: 950,
    yearsToMaturity: 10,
    couponFrequency: CouponFrequency.SEMIANNUAL,
};

export function useFormValidation(): IFormReturn {
    const [values, setValues] = useState<IBondFormInputs>({ ...INITIAL_VALUES });
    const [errors, setErrors] = useState<IFieldErrors>({});

    const setField = useCallback(
        (field: keyof IBondFormInputs, value: number | string): void => {
            setValues((prev) => ({ ...prev, [field]: value }));
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        },
        [],
    );

    const validate = useCallback((): IBondFormInputs | null => {
        const result = bondFormSchema.safeParse(values);
        if (result.success) {
            setErrors({});
            return result.data as IBondFormInputs;
        }
        const fieldErrors: IFieldErrors = {};
        for (const issue of result.error.issues) {
            const field = issue.path[0] as keyof IFieldErrors;
            if (fieldErrors[field] === undefined) {
                fieldErrors[field] = issue.message;
            }
        }
        setErrors(fieldErrors);
        return null;
    }, [values]);

    const reset = useCallback((): void => {
        setValues({ ...INITIAL_VALUES });
        setErrors({});
    }, []);

    const isValid = Object.values(errors).every(
        (e) => e === undefined || e === '',
    );

    return { values, errors, isValid, setField, validate, reset };
}
