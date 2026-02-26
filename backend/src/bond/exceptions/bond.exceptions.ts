import { BadRequestException, NotFoundException } from '@nestjs/common';
import { BondErrorCode } from '../interfaces/bond.interfaces';

export class BondCalculationException extends BadRequestException {
    readonly errorCode = BondErrorCode.CALCULATION_FAILED;

    constructor(detail: string) {
        super(`Bond calculation failed: ${detail}`);
    }
}

export class BondNotFoundException extends NotFoundException {
    readonly errorCode = BondErrorCode.NOT_FOUND;

    constructor(id: string) {
        super(`Bond calculation with id '${id}' not found`);
    }
}
