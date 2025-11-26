import { Module } from '@nestjs/common';
import { RoyaltyService } from './royalty.service';
import { RoyaltyController } from './royalty.controller';
import { Royalty } from './entities/royalty.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Royalty])],
  controllers: [RoyaltyController],
  providers: [RoyaltyService],
})
export class RoyaltyModule {}
