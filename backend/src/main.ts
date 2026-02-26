import { NestFactory } from '@nestjs/core';
import { ValidationPipe, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { AppModule } from './app.module';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';
import { ResponseInterceptor } from './common/interceptors/response.interceptor';
import { SESSION_HEADER } from './common/constants/app.constants';

const DEFAULT_PORT = 3000;

async function bootstrap(): Promise<void> {
    const app = await NestFactory.create(AppModule);
    const configService = app.get(ConfigService);
    const logger = new Logger('Bootstrap');

    app.getHttpAdapter().getInstance().set('trust proxy', 1);
    app.setGlobalPrefix('api');

    const frontendOrigin =
        configService.get<string>('FRONTEND_ORIGIN') ?? 'http://localhost:5173';

    app.enableCors({
        origin: frontendOrigin,
        methods: ['GET', 'POST', 'DELETE'],
        allowedHeaders: ['Content-Type', SESSION_HEADER],
    });

    app.useGlobalPipes(
        new ValidationPipe({
            whitelist: true,
            forbidNonWhitelisted: true,
            transform: true,
        }),
    );

    app.useGlobalFilters(new HttpExceptionFilter());
    app.useGlobalInterceptors(new ResponseInterceptor());

    const swaggerConfig = new DocumentBuilder()
        .setTitle('Bond Yield Calculator API')
        .setDescription('API for calculating bond yields and managing sessions')
        .setVersion('1.0')
        .build();

    const document = SwaggerModule.createDocument(app, swaggerConfig);
    SwaggerModule.setup('api/docs', app, document);

    const port = configService.get<number>('PORT') ?? DEFAULT_PORT;
    await app.listen(port);
    logger.log(`Backend running on http://localhost:${port}/api`);
}

void bootstrap();
