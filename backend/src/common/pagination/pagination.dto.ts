import { IsInt, Min, Max } from 'class-validator';
import { Type } from 'class-transformer';
import { ApiPropertyOptional } from '@nestjs/swagger';
import {
    DEFAULT_PAGE,
    DEFAULT_PAGE_SIZE,
    MAX_PAGE_SIZE,
} from '../constants/app.constants';

export class PaginationDto {
    @ApiPropertyOptional({ default: DEFAULT_PAGE })
    @IsInt()
    @Min(1)
    @Type(() => Number)
    page: number = DEFAULT_PAGE;

    @ApiPropertyOptional({ default: DEFAULT_PAGE_SIZE })
    @IsInt()
    @Min(1)
    @Max(MAX_PAGE_SIZE)
    @Type(() => Number)
    pageSize: number = DEFAULT_PAGE_SIZE;
}
