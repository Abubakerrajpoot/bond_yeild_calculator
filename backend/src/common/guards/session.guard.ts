import {
    Injectable,
    CanActivate,
    ExecutionContext,
} from '@nestjs/common';
import { SessionService } from '../../session/session.service';
import { SessionMissingException } from '../../session/exceptions/session.exceptions';
import { ISession } from '../../session/interfaces/session.interfaces';
import { SESSION_HEADER } from '../constants/app.constants';

interface IRequestWithSession {
    headers: Record<string, string | undefined>;
    session: ISession;
}

@Injectable()
export class SessionGuard implements CanActivate {
    constructor(private readonly sessionService: SessionService) { }

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const request = context
            .switchToHttp()
            .getRequest<IRequestWithSession>();

        const sessionId = request.headers[SESSION_HEADER];

        if (sessionId === undefined || sessionId === '') {
            throw new SessionMissingException();
        }

        const session = await this.sessionService.validateSession(sessionId);
        request.session = session;
        this.sessionService.touchSession(sessionId);

        return true;
    }
}
