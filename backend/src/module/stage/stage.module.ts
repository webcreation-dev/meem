import { Module } from '@nestjs/common';
import { StageService } from './stage.service';
import { StageController } from './stage.controller';
import { Application } from '../application/entities/application.entity';
import { Stage } from './entities/stage.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ApplicationService } from '../application/application.service';

@Module({
  imports: [TypeOrmModule.forFeature([Stage, Application])],
  controllers: [StageController],
  providers: [StageService, ApplicationService],
})
export class StageModule {}
