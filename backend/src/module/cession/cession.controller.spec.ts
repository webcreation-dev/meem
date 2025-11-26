import { Test, TestingModule } from '@nestjs/testing';
import { CessionController } from './cession.controller';
import { CessionService } from './cession.service';

describe('CessionController', () => {
  let controller: CessionController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [CessionController],
      providers: [CessionService],
    }).compile();

    controller = module.get<CessionController>(CessionController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
