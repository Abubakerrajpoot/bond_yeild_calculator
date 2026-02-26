import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, isValidObjectId } from 'mongoose';
import {
    BondCalculation,
    BondCalculationDocument,
} from './entities/bond-calculation.schema';
import {
    IBondCalculation,
    IBondInputs,
    IBondOutputs,
    ICashFlowPeriod,
} from './interfaces/bond.interfaces';

interface ISaveData {
    sessionId: string;
    inputs: IBondInputs;
    outputs: IBondOutputs;
    cashFlowSchedule: ICashFlowPeriod[];
}

@Injectable()
export class BondRepository {
    constructor(
        @InjectModel(BondCalculation.name)
        private readonly model: Model<BondCalculationDocument>,
    ) { }

    async save(data: ISaveData): Promise<IBondCalculation> {
        const doc = new this.model(data);
        const saved = await doc.save();
        return saved.toObject() as unknown as IBondCalculation;
    }

    async findAll(
        sessionId: string,
        page: number,
        pageSize: number,
    ): Promise<[IBondCalculation[], number]> {
        const filter = { sessionId };
        const skip = (page - 1) * pageSize;

        const [docs, total] = await Promise.all([
            this.model
                .find(filter)
                .sort({ createdAt: -1 })
                .skip(skip)
                .limit(pageSize)
                .lean<IBondCalculation[]>()
                .exec(),
            this.model.countDocuments(filter).exec(),
        ]);

        return [docs, total];
    }

    async findById(
        sessionId: string,
        id: string,
    ): Promise<IBondCalculation | null> {
        if (!isValidObjectId(id)) {
            return null;
        }

        const doc = await this.model
            .findOne({ _id: id, sessionId })
            .lean<IBondCalculation>()
            .exec();

        return doc ?? null;
    }
}
