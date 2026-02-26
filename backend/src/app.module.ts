import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { ScheduleModule } from '@nestjs/schedule';
import { SessionModule } from './session/session.module';
import { BondModule } from './bond/bond.module';

@Module({
    imports: [
        ConfigModule.forRoot({ isGlobal: true }),
        MongooseModule.forRootAsync({
            useFactory: (cfg: ConfigService): { uri: string } => ({
                uri: cfg.get<string>('MONGODB_URI') ?? 'mongodb://localhost:27017/bond_calculator',
            }),
            inject: [ConfigService],
        }),
        ScheduleModule.forRoot(),
        SessionModule,
        BondModule,
    ],
})
export class AppModule { }
