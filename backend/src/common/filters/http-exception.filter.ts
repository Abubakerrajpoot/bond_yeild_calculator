import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    Logger,
} from '@nestjs/common';
import { Response, Request } from 'express';

interface IFieldError {
    field: string;
    message: string;
    value: unknown;
}

interface IErrorResponse {
    status: 'error';
    statusCode: number;
    errorCode: string;
    message: string;
    errors?: IFieldError[];
    timestamp: string;
    path: string;
}

interface IValidationResponse {
    message: string | string[];
    error?: string;
    statusCode?: number;
}

interface IMongoError {
    code?: number;
    name?: string;
    message: string;
}

interface ICustomException extends HttpException {
    errorCode?: string;
}

function isValidationResponse(raw: unknown): raw is IValidationResponse {
    return (
        typeof raw === 'object' &&
        raw !== null &&
        'message' in raw
    );
}

function parseValidationMessages(messages: string[]): IFieldError[] {
    return messages.map((msg: string): IFieldError => ({
        field: msg.split(' ')[0] ?? 'unknown',
        message: msg,
        value: null,
    }));
}

function buildErrorFromHttpException(exception: HttpException): {
    statusCode: number;
    message: string;
    errorCode: string;
    errors?: IFieldError[];
} {
    const statusCode = exception.getStatus();
    const raw = exception.getResponse();
    const errorCode = (exception as ICustomException).errorCode ?? 'HTTP_ERROR';

    if (typeof raw === 'string') {
        return { statusCode, message: raw, errorCode };
    }

    if (isValidationResponse(raw) && Array.isArray(raw.message)) {
        return {
            statusCode,
            message: 'Validation failed',
            errorCode: 'VALIDATION_ERROR',
            errors: parseValidationMessages(raw.message),
        };
    }

    if (isValidationResponse(raw)) {
        const message = typeof raw.message === 'string'
            ? raw.message
            : 'Request failed';
        return { statusCode, message, errorCode };
    }

    return { statusCode, message: 'Request failed', errorCode };
}

function buildErrorFromMongoError(exception: IMongoError): {
    statusCode: number;
    message: string;
    errorCode: string;
} {
    if (exception.code === 11000) {
        return {
            statusCode: 409,
            message: 'Duplicate key conflict',
            errorCode: 'DUPLICATE_KEY',
        };
    }

    if (exception.name === 'CastError') {
        return {
            statusCode: 400,
            message: 'Invalid identifier format',
            errorCode: 'INVALID_ID',
        };
    }

    return {
        statusCode: 500,
        message: 'Internal server error',
        errorCode: 'INTERNAL_ERROR',
    };
}

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
    private readonly logger = new Logger(HttpExceptionFilter.name);

    catch(exception: unknown, host: ArgumentsHost): void {
        const ctx = host.switchToHttp();
        const response = ctx.getResponse<Response>();
        const request = ctx.getRequest<Request>();

        const errorResponse = this.resolveError(exception);

        const body: IErrorResponse = {
            status: 'error',
            statusCode: errorResponse.statusCode,
            errorCode: errorResponse.errorCode,
            message: errorResponse.message,
            timestamp: new Date().toISOString(),
            path: request.url,
        };

        if (errorResponse.errors !== undefined) {
            body.errors = errorResponse.errors;
        }

        response.status(errorResponse.statusCode).json(body);
    }

    private resolveError(exception: unknown): {
        statusCode: number;
        message: string;
        errorCode: string;
        errors?: IFieldError[];
    } {
        if (exception instanceof HttpException) {
            return buildErrorFromHttpException(exception);
        }

        const mongoError = exception as IMongoError;
        if (mongoError.code === 11000 || mongoError.name === 'CastError') {
            return buildErrorFromMongoError(mongoError);
        }

        this.logger.error('Unhandled exception', exception);
        return {
            statusCode: 500,
            message: 'Internal server error',
            errorCode: 'INTERNAL_ERROR',
        };
    }
}
