import {
    Controller,
    Post,
    Get,
    Delete,
    Body,
    HttpCode,
    UseGuards,
    Req,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { Request } from 'express';
import { SessionService } from './session.service';
import { CreateSessionDto } from './dto/create-session.dto';
import { ISession, ISessionContext } from './interfaces/session.interfaces';
import { SessionGuard } from '../common/guards/session.guard';
import { CurrentSession } from '../common/decorators/session.decorator';

interface ITerminationResponse {
    message: string;
}

@ApiTags('Session')
@Controller('session')
export class SessionController {
    constructor(private readonly sessionService: SessionService) { }

    @Post()
    @HttpCode(201)
    @ApiOperation({ summary: 'Create a new anonymous session' })
    async create(
        @Body() dto: CreateSessionDto,
        @Req() req: Request,
    ): Promise<ISessionContext> {
        const userAgent = (req.headers['user-agent'] as string) ?? 'unknown';
        const ipAddress = req.ip ?? '0.0.0.0';
        return this.sessionService.createSession(dto, userAgent, ipAddress);
    }

    @Get('me')
    @UseGuards(SessionGuard)
    @ApiOperation({ summary: 'Get current session info' })
    async getMe(
        @CurrentSession() session: ISession,
    ): Promise<ISessionContext> {
        return this.sessionService.getSessionContext(session.sessionId);
    }

    @Delete()
    @UseGuards(SessionGuard)
    @ApiOperation({ summary: 'Deactivate current session' })
    async deactivate(
        @CurrentSession() session: ISession,
    ): Promise<ITerminationResponse> {
        await this.sessionService.deactivateSession(session.sessionId);
        return { message: 'Session terminated' };
    }
}
