import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import {
    BondCalculation,
    BondCalculationSchema,
} from './entities/bond-calculation.schema';
import { BondController } from './bond.controller';
import { BondService } from './bond.service';
import { BondRepository } from './bond.repository';
import { SessionModule } from '../session/session.module';

@Module({
    imports: [
        MongooseModule.forFeature([
            { name: BondCalculation.name, schema: BondCalculationSchema },
        ]),
        SessionModule,
    ],
    controllers: [BondController],
    providers: [BondService, BondRepository],
})
export class BondModule { }
