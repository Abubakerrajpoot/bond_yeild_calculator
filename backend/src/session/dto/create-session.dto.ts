import { IsString, IsOptional, MaxLength } from 'class-validator';
import { ApiPropertyOptional } from '@nestjs/swagger';

export class CreateSessionDto {
    @ApiPropertyOptional({ maxLength: 64 })
    @IsString()
    @IsOptional()
    @MaxLength(64)
    fingerprint?: string;
}
