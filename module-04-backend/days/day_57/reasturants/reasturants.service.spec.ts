import { Test, TestingModule } from '@nestjs/testing';
import { ReasturantsService } from './reasturants.service';

describe('ReasturantsService', () => {
  let service: ReasturantsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [ReasturantsService],
    }).compile();

    service = module.get<ReasturantsService>(ReasturantsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
