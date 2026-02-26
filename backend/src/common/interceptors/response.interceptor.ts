import {
    Injectable,
    NestInterceptor,
    ExecutionContext,
    CallHandler,
} from '@nestjs/common';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';
import { Response } from 'express';

interface IApiSuccessResponse<TData> {
    status: 'success';
    statusCode: number;
    data: TData;
    timestamp: string;
}

@Injectable()
export class ResponseInterceptor<TData>
    implements NestInterceptor<TData, IApiSuccessResponse<TData>> {
    intercept(
        context: ExecutionContext,
        next: CallHandler<TData>,
    ): Observable<IApiSuccessResponse<TData>> {
        const httpContext = context.switchToHttp();
        const response = httpContext.getResponse<Response>();

        return next.handle().pipe(
            map(
                (data: TData): IApiSuccessResponse<TData> => ({
                    status: 'success',
                    statusCode: response.statusCode,
                    data,
                    timestamp: new Date().toISOString(),
                }),
            ),
        );
    }
}
