import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StatiticsController } from './statistics.controller';
import { Royalty } from '../royalty/entities/royalty.entity';
import { Application } from '../application/entities/application.entity';
import { ApplicationService } from '../application/application.service';
import { RoyaltyService } from '../royalty/royalty.service';

@Module({
  imports: [TypeOrmModule.forFeature([Application, Royalty])],
  controllers: [StatiticsController],
  providers: [ApplicationService, RoyaltyService],
})
export class StatisticModule {}
