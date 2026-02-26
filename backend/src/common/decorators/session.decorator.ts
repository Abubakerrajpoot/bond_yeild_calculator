import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { ISession } from '../../session/interfaces/session.interfaces';

interface IRequestWithSession {
    session: ISession;
}

export const CurrentSession = createParamDecorator(
    (_data: unknown, ctx: ExecutionContext): ISession => {
        const request = ctx.switchToHttp().getRequest<IRequestWithSession>();
        return request.session;
    },
);
