import {
    Controller,
    Post,
    Get,
    Body,
    Param,
    Query,
    HttpCode,
    UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation } from '@nestjs/swagger';
import { BondService } from './bond.service';
import { SessionService } from '../session/session.service';
import { CalculateBondDto } from './dto/calculate-bond.dto';
import { PaginationDto } from '../common/pagination/pagination.dto';
import { IBondCalculation } from './interfaces/bond.interfaces';
import { ISession } from '../session/interfaces/session.interfaces';
import { IPaginatedResult } from '../common/pagination/paginated-result.interface';
import { SessionGuard } from '../common/guards/session.guard';
import { CurrentSession } from '../common/decorators/session.decorator';

@ApiTags('Bond')
@Controller('bond')
@UseGuards(SessionGuard)
export class BondController {
    constructor(
        private readonly bondService: BondService,
        private readonly sessionService: SessionService,
    ) { }

    @Post('calculate')
    @HttpCode(201)
    @ApiOperation({ summary: 'Calculate bond yield and save result' })
    async calculate(
        @Body() dto: CalculateBondDto,
        @CurrentSession() session: ISession,
    ): Promise<IBondCalculation> {
        const result = this.bondService.calculateBond(dto);
        const saved = await this.bondService.saveCalculation(
            session.sessionId,
            dto,
            result,
        );
        await this.sessionService.incrementCalculationCount(session.sessionId);
        return saved;
    }

    @Get('history')
    @ApiOperation({ summary: 'Get paginated calculation history' })
    async getHistory(
        @Query() pagination: PaginationDto,
        @CurrentSession() session: ISession,
    ): Promise<IPaginatedResult<IBondCalculation>> {
        return this.bondService.getHistory(
            session.sessionId,
            pagination.page,
            pagination.pageSize,
        );
    }

    @Get('history/:id')
    @ApiOperation({ summary: 'Get a single calculation by ID' })
    async getById(
        @Param('id') id: string,
        @CurrentSession() session: ISession,
    ): Promise<IBondCalculation> {
        return this.bondService.getById(session.sessionId, id);
    }
}
