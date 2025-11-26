import { Test, TestingModule } from '@nestjs/testing';
import { CessionService } from './cession.service';

describe('CessionService', () => {
  let service: CessionService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [CessionService],
    }).compile();

    service = module.get<CessionService>(CessionService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
