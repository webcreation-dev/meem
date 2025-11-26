import { Module } from '@nestjs/common';
import { CessionService } from './cession.service';
import { CessionController } from './cession.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { CessionEntity } from './entities/cession.entity';

@Module({
  imports: [TypeOrmModule.forFeature([CessionEntity])],
  controllers: [CessionController],
  providers: [CessionService],
})
export class CessionModule {}
