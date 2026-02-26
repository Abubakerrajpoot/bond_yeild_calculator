import {
    NotFoundException,
    UnauthorizedException,
} from '@nestjs/common';
import { SessionErrorCode } from '../interfaces/session.interfaces';
import { SESSION_HEADER } from '../../common/constants/app.constants';

export class SessionNotFoundException extends NotFoundException {
    readonly errorCode = SessionErrorCode.NOT_FOUND;

    constructor() {
        super('Session not found');
    }
}

export class SessionInactiveException extends UnauthorizedException {
    readonly errorCode = SessionErrorCode.INACTIVE;

    constructor() {
        super('Session is no longer active');
    }
}

export class SessionExpiredException extends UnauthorizedException {
    readonly errorCode = SessionErrorCode.EXPIRED;

    constructor() {
        super('Session has expired');
    }
}

export class SessionMissingException extends UnauthorizedException {
    readonly errorCode = SessionErrorCode.MISSING;

    constructor() {
        super(`${SESSION_HEADER} header is required`);
    }
}
